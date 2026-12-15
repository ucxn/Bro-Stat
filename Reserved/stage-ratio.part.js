const calcStageRatio = (W, L_int, L_hp) => {
    if (W === 0) return 1.0;
    const L_max = Math.max(L_int, L_hp);
    const L_min = Math.min(L_int, L_hp);
    const Gap = Math.abs(L_int - L_hp);
    if (L_int > 0.84 * W && L_hp > 0.75 * W && (L_max < 1.5 * W || Gap < 0.6 * W)) {
        return ((L_int + L_hp) / (2 * W));
    } else if (L_min < W && W < L_max && L_max < 1.5 * W) {
        return L_max / W;
    } else {
        return (Math.abs(L_int - W) < Math.abs(L_hp - W) ? L_int : L_hp) / W;
    }
  };