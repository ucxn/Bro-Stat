if (S.wInstUp > 0) { S.wTotUp += (S.wInstUp + cWU) * wDt * 0.0005; }
        else if (cWU > 0) { S.wTotUp += cWU * 0.5 * CONFIG.wanRefreshInterval; S.wZEU += cWU * 0.5 * CONFIG.wanRefreshInterval; S.wZEUC++; }
        if (S.wInstDn > 0) { S.wTotDn += (S.wInstDn + cWD) * wDt * 0.0005; }
        else if (cWD > 0) { S.wTotDn += cWD * 0.5 * CONFIG.wanRefreshInterval; S.wZED += cWD * 0.5 * CONFIG.wanRefreshInterval; S.wZEDC++; }