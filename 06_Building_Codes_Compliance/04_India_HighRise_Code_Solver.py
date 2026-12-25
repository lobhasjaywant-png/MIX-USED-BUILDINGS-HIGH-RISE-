#!/usr/bin/env python3
"""
India 4-City Mixed-Use High-Rise Statutory Compliance Solver
Covers: Mumbai (DCPR 2034), Ahmedabad (CGDCR 2017), Hyderabad (GO 168), Bengaluru (RMP 2015)
Standards: NBC 2016 Part 4 (Tables 3, 4, 5, Cl. 4.5.2, 4.6.2, 4.7, 4.12.3, 3.4.6.3) & Part 9,
           IS 1893 (Part 1):2016 (2025 rev withdrawn Mar 2026), IS 875 (Pt 3):2015 + Amd 2 (Jun 2020),
           IS 16700:2023 (1st Rev), BEE ECSBC 2024 / ECBC 2017,
           RPwD 2016 / MoHUA Harmonised Guidelines 2021 (Table 3.1),
           MoEFCC EIA 2006 (SC Vanashakti Aug 2025).

Usage:
    python 04_India_HighRise_Code_Solver.py --plot-w 110 --plot-d 95 --road-w 30 \
        --podium-w 67.2 --podium-d 50.4 --podium-floors 4 --podium-f2f 4.6 \
        --tower-plate 1550 --tower-floors 27 --tower-f2f 4.0 \
        --basement-area-per-lvl 8467.2 --basements 2 --json
"""

import argparse
import json
import math
import sys


def calc_k2_cat3(height_m: float) -> float:
    """IS 875 (Part 3):2015 Table 2 Terrain Category 3 k2(z)."""
    pts = [(10.0, 0.91), (15.0, 0.97), (20.0, 1.01), (30.0, 1.06),
           (50.0, 1.12), (100.0, 1.20), (150.0, 1.24), (200.0, 1.28)]
    if height_m <= 10.0:
        return 0.91
    if height_m >= 200.0:
        return 1.28
    for (h0, k0), (h1, k1) in zip(pts, pts[1:]):
        if h0 <= height_m <= h1:
            return k0 + ((height_m - h0) / (h1 - h0)) * (k1 - k0)
    return 1.28


def accessible_bays_2021(req_ecs: int) -> int:
    """MoHUA Harmonised Guidelines 2021 §3.4.1 Table 3.1 accessible parking bays."""
    if req_ecs <= 0:
        return 0
    if req_ecs <= 50:
        return 1
    if req_ecs <= 100:
        return 2
    return 2 + math.ceil((req_ecs - 100) / 100.0)


def hyd_setback(height_m: float) -> float:
    """Hyderabad GO Ms No 168 Rule 7 Table IV uniform all-round setback (m)."""
    if height_m <= 15.0:
        return 5.0
    brackets = [
        (21.0, 7.0), (24.0, 8.0), (27.0, 9.0), (30.0, 10.0),
        (35.0, 11.0), (40.0, 12.0), (45.0, 13.0), (50.0, 14.0), (55.0, 16.0),
    ]
    for limit, sb in brackets:
        if height_m <= limit:
            return sb
    return 16.0 + math.ceil((height_m - 55.0) / 5.0) * 0.5


def blr_setback(height_m: float) -> float:
    """Bengaluru RMP 2015 Table 9 uniform all-round setback (m)."""
    if height_m <= 12.0:
        return 4.0
    brackets = [
        (15.0, 5.0), (18.0, 6.0), (21.0, 7.0), (24.0, 8.0), (27.0, 9.0),
        (30.0, 10.0), (35.0, 11.0), (40.0, 12.0), (45.0, 13.0), (50.0, 14.0),
    ]
    for limit, sb in brackets:
        if height_m <= limit:
            return sb
    return 16.0


def audit_city(city: str, args) -> dict:
    plot_area = args.plot_w * args.plot_d
    podium_plate = args.podium_w * args.podium_d
    retail_bua = podium_plate * args.podium_floors
    office_bua = args.tower_plate * args.tower_floors
    fsi_bua = retail_bua + office_bua
    implied_far = fsi_bua / plot_area

    podium_h = args.podium_floors * args.podium_f2f
    total_height = round(podium_h + args.tower_floors * args.tower_f2f, 2)
    total_floors = args.podium_floors + args.tower_floors
    basement_total_area = args.basement_area_per_lvl * args.basements
    total_const_bua = fsi_bua + basement_total_area

    # Basement capacity (32 m2/ECS conventional, 1.375x blended with 2-tier stacker in B2)
    conv_ecs = math.floor(basement_total_area / 32.0)
    stack_b2_ecs = math.floor((args.basement_area_per_lvl / 32.0) + (args.basement_area_per_lvl / 32.0) * 1.75) if args.basements >= 2 else math.floor((basement_total_area / 32.0) * 1.75)
    auto_all_ecs = math.floor((basement_total_area / 32.0) * 1.85)

    # NBC 2016 Part 4 Egress & Fire
    occ_retail_flr = math.ceil(podium_plate / 4.5)  # Blended 3.0 street / 6.0 upper
    occ_office_flr = math.ceil(args.tower_plate / 10.0)
    podium_stair_units = math.ceil(occ_retail_flr / 50.0)
    podium_stairs_2m = max(2, math.ceil((podium_stair_units * 0.5) / 2.0))
    office_stair_units = math.ceil(occ_office_flr / 50.0)
    office_stairs_15m = max(2, math.ceil((office_stair_units * 0.5) / 1.5))
    fire_lifts = max(2, math.ceil(args.tower_plate / 1200.0))

    # Basement compartmentation (NBC Cl. 4.5.2) & 12 ACH smoke extract (3.7m avg F2F)
    compartments_per_lvl = math.ceil(args.basement_area_per_lvl / (3000.0 if args.sprinklered else 750.0))
    smoke_extract_m3s = round((args.basement_area_per_lvl * 3.7 * 12.0) / 3600.0, 2)

    # Actual podium margins on plot
    podium_margin_x = round((args.plot_w - args.podium_w) / 2.0, 2)
    podium_margin_y = round((args.plot_d - args.podium_d) / 2.0, 2)
    min_podium_margin = min(podium_margin_x, podium_margin_y)

    # NBC 2016 Part 4 Cl. 4.12.3 standard refuge floors (>24 m, then every 15 m)
    nbc_refuge_count = 1 + int((total_height - 24.0) // 15.0) if total_height > 24.0 else 0

    # City-specific rules
    if city == "mumbai":
        max_fsi = (5.0 if args.road_w >= 27 else 4.0 if args.road_w >= 18 else 3.0) * 1.20
        max_gc = 0.50
        req_setback = 16.0 if total_height > 70 else max(9.0, round(total_height / 4.0, 1))
        min_fire_lane = 9.0 if total_height > 70 else 6.0
        ecs_r = min(800.0, retail_bua) / 40.0 + max(0.0, retail_bua - 800.0) / 80.0
        ecs_o = min(1500.0, office_bua) / 37.5 + max(0.0, office_bua - 1500.0) / 75.0
        req_ecs = math.ceil((ecs_r + ecs_o) * 1.10)
        refuge_count = 1 + max(0, (total_floors - 7) // 7) if total_height > 24.0 else 0
        hrc_trigger = total_height > 70.0
        seismic, wind, climate = "Zone III (Z=0.16)", "44 m/s (Zone 3)", "Warm-Humid"
        z_val, soil_type, vb = 0.16, 2, 44.0
        podium_setback_ok = min_podium_margin >= min_fire_lane
    elif city == "ahmedabad":
        max_fsi = 5.40 if args.road_w >= 36 else (4.00 if args.road_w >= 24 else (2.70 if args.road_w >= 18 else 2.25))
        max_gc = 0.40
        req_setback = 12.0 if total_height > 45 else (9.0 if total_height > 25 else 6.0)
        min_fire_lane = 6.0
        req_park_area = retail_bua * 0.50 + office_bua * 0.30
        req_ecs = math.ceil(req_park_area / 32.0)
        refuge_count = nbc_refuge_count
        hrc_trigger = total_height >= 70.0
        seismic, wind, climate = "Zone III (Z=0.16)", "39 m/s (Zone 2)", "Hot-Dry"
        z_val, soil_type, vb = 0.16, 2, 39.0
        podium_setback_ok = min_podium_margin >= min_fire_lane
    elif city == "hyderabad":
        max_fsi = None  # Unlimited FAR
        max_gc = 0.45
        req_setback = hyd_setback(total_height)
        min_fire_lane = 7.0
        req_park_area = retail_bua * 0.60 + office_bua * 0.40
        req_ecs = math.ceil(req_park_area / 32.0)
        refuge_count = nbc_refuge_count
        hrc_trigger = False
        seismic, wind, climate = "Zone II (Z=0.10)", "44 m/s (Zone 3)", "Composite"
        z_val, soil_type, vb = 0.10, 1, 44.0
        # Table IV uniform setback applies to entire building footprint
        podium_setback_ok = min_podium_margin >= req_setback
    elif city == "bengaluru":
        max_fsi = 3.25 if args.road_w > 30 else (3.00 if args.road_w >= 24 else (2.50 if args.road_w >= 18 else 2.25))
        max_gc = 0.45 if args.road_w >= 24 else 0.50
        req_setback = blr_setback(total_height)
        min_fire_lane = 8.0 if total_height > 21 else 6.0
        req_ecs = math.ceil((fsi_bua / 50.0) * 1.10)
        refuge_count = nbc_refuge_count
        hrc_trigger = False
        seismic, wind, climate = "Zone II (Z=0.10)", "33 m/s (Zone 1)", "Temperate"
        z_val, soil_type, vb = 0.10, 1, 33.0
        podium_setback_ok = min_podium_margin >= min_fire_lane
    else:
        raise ValueError(f"Unknown city: {city}")

    # IS 16700:2023 & IS 1893:2016 vs IS 875 (Pt 3):2015 + Amd 2 lateral governing check
    tower_aspect = 1.45 if args.plot_w >= args.plot_d else (1.0 / 1.45)
    tower_w = math.sqrt(args.tower_plate * tower_aspect)
    tower_d = args.tower_plate / max(10.0, tower_w)
    short_dim = max(10.0, min(tower_w, tower_d))
    slenderness = round(total_height / short_dim, 2)
    slenderness_max = 9.0 if z_val <= 0.10 else 8.0
    ta_sec = round(0.0672 * (total_height ** 0.75), 2) if total_height >= 50.0 else round((0.09 * total_height) / math.sqrt(short_dim), 2)
    dynamic_wind_req = slenderness > 5.0 or ta_sec > 1.0
    gust_factor = round(1.05 + min(0.32, 0.08 * math.sqrt(ta_sec) + 0.025 * max(0.0, slenderness - 4.0)), 2) if dynamic_wind_req else 1.00

    dz = total_height / 10.0
    v_wind_sum = 0.0
    for i in range(10):
        z_mid = (i + 0.5) * dz
        w_z = args.podium_w if z_mid <= podium_h else tower_w
        vz_z = vb * calc_k2_cat3(z_mid)
        pz_z = (0.6 * vz_z * vz_z) / 1000.0
        v_wind_sum += pz_z * 1.28 * gust_factor * w_z * dz
    v_wind_kn = round(v_wind_sum)

    if soil_type == 1:
        sa_over_g = round(1.0 + 15.0 * ta_sec, 3) if ta_sec <= 0.10 else (2.50 if ta_sec <= 0.40 else (round(1.00 / ta_sec, 3) if ta_sec <= 4.0 else 0.25))
    else:
        sa_over_g = round(1.0 + 15.0 * ta_sec, 3) if ta_sec <= 0.10 else (2.50 if ta_sec <= 0.55 else (round(1.36 / ta_sec, 3) if ta_sec <= 4.0 else 0.34))
    ah_min = {0.10: 0.007, 0.16: 0.011, 0.24: 0.016, 0.36: 0.024}.get(z_val, 0.011)
    ah = round(max((z_val / 2.0) * (1.2 / 5.0) * sa_over_g, ah_min), 4)
    v_seismic_kn = round(ah * fsi_bua * 12.8)
    lateral_driver = "Wind" if v_wind_kn >= v_seismic_kn else "Seismic"

    # NBC 2016 Part 9 Daily Domestic + Flushing Water & STP Sizing
    water_kld = round(((retail_bua / 30.0) * 45.0 + (retail_bua / 12.0) * 15.0 + (office_bua / 10.0) * 45.0) / 1000.0, 1)
    stp_kld = round(water_kld * 0.85 * 1.15, 1)

    env_w = max(0.0, args.plot_w - 2.0 * req_setback)
    env_d = max(0.0, args.plot_d - 2.0 * req_setback)
    max_tower_env = env_w * env_d
    eia_cat = "SEIAA 8(b) Cat B1 (>=1,50,000 m2)" if total_const_bua >= 150000 else ("SEIAA 8(a) Cat B2 (>=20,000 m2)" if total_const_bua >= 20000 else "Exempt (<20,000 m2)")

    return {
        "city": city.title(),
        "plot_area_m2": round(plot_area, 1),
        "fsi_bua_m2": round(fsi_bua, 1),
        "implied_far": round(implied_far, 2),
        "max_permissible_far": max_fsi if max_fsi is not None else "Unlimited",
        "far_compliant": True if max_fsi is None else (implied_far <= max_fsi),
        "ground_coverage_pct": round((podium_plate / plot_area) * 100.0, 1),
        "max_gc_pct": round(max_gc * 100.0, 1),
        "total_height_m": total_height,
        "req_tower_setback_m": req_setback,
        "tower_envelope_m2": round(max_tower_env, 1),
        "tower_fits_setback": max_tower_env >= args.tower_plate,
        "min_podium_margin_m": min_podium_margin,
        "min_fire_lane_m": min_fire_lane,
        "podium_setback_ok": podium_setback_ok,
        "refuge_floors": refuge_count,
        "podium_stairs_2m": podium_stairs_2m,
        "tower_stairs_15m": office_stairs_15m,
        "fire_lifts": fire_lifts,
        "basement_compartments_per_lvl": compartments_per_lvl,
        "smoke_extract_m3s_per_lvl": smoke_extract_m3s,
        "required_ecs": req_ecs,
        "accessible_ecs_b1": accessible_bays_2021(req_ecs),
        "conv_b1_b2_ecs": conv_ecs,
        "stack_b2_ecs": stack_b2_ecs,
        "auto_all_ecs": auto_all_ecs,
        "conv_balance": conv_ecs - req_ecs,
        "stack_b2_balance": stack_b2_ecs - req_ecs,
        "auto_all_balance": auto_all_ecs - req_ecs,
        "total_const_bua_m2": round(total_const_bua, 1),
        "eia_category": eia_cat,
        "hrc_or_stc_required": hrc_trigger,
        "seismic": seismic,
        "wind": wind,
        "climate": climate,
        "ta_sec": ta_sec,
        "slenderness": slenderness,
        "slenderness_max_is16700_2023": slenderness_max,
        "wind_tunnel_req_is16700_2023": total_height > 150.0 or ta_sec > 5.0,
        "gust_factor": gust_factor,
        "v_wind_kn": v_wind_kn,
        "ah_is1893": ah,
        "v_seismic_kn": v_seismic_kn,
        "lateral_driver": lateral_driver,
        "water_kld_nbc_pt9": water_kld,
        "stp_kld": stp_kld,
        "standards_edition": "IS 16700:2023 | IS 1893:2016 | IS 875 Pt3:2015+Amd2 | ECSBC 2024 | NBC 2016 Pt4/Pt9",
    }


def main():
    p = argparse.ArgumentParser(description="4-City Indian High-Rise Statutory Compliance Solver")
    p.add_argument("--plot-w", type=float, required=True)
    p.add_argument("--plot-d", type=float, required=True)
    p.add_argument("--road-w", type=float, default=30.0)
    p.add_argument("--podium-w", type=float, required=True)
    p.add_argument("--podium-d", type=float, required=True)
    p.add_argument("--podium-floors", type=int, default=4)
    p.add_argument("--podium-f2f", type=float, default=4.6)
    p.add_argument("--tower-plate", type=float, required=True)
    p.add_argument("--tower-floors", type=int, required=True)
    p.add_argument("--tower-f2f", type=float, default=4.0)
    p.add_argument("--basement-area-per-lvl", type=float, required=True)
    p.add_argument("--basements", type=int, default=2)
    p.add_argument("--sprinklered", action="store_true", default=True)
    p.add_argument("--json", action="store_true")
    args = p.parse_args()

    out = [audit_city(c, args) for c in ("mumbai", "ahmedabad", "hyderabad", "bengaluru")]
    if args.json:
        print(json.dumps(out, indent=2))
    else:
        for r in out:
            print(f"=== {r['city']} ===")
            for k, v in r.items():
                if k != "city":
                    print(f"  {k}: {v}")


if __name__ == "__main__":
    main()
