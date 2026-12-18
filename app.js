(() => {
  const STORAGE_KEY = "savings-goals-map-v1";

  const periods = {
    weekly: 52,
    fortnightly: 26,
    monthly: 12,
    annual: 1
  };

  const periodLabels = {
    weekly: "week",
    fortnightly: "fortnight",
    monthly: "month",
    annual: "year"
  };

  const defaultState = {
    view: "simple",
    period: "annual",
    annualIncome: 100000,    // Canonical annual take-home rate
    startingSavings: 20000, // One-off lump sum initial reserve ($)
    annualExpenses: 50000,  // Canonical annual expenses rate
    years: 10,              // Planning horizon in years
    tiers: [
      {
        id: "tier-1",
        goals: [
          { id: "g-beach", name: "Beach house", amount: 500000 },
          { id: "g-travel", name: "Travel", amount: 30000 }
        ]
      },
      {
        id: "tier-2",
        goals: [
          { id: "g-reno", name: "Renovation", amount: 100000 }
        ]
      },
      {
        id: "tier-3",
        goals: [
          { id: "g-boat", name: "Boat", amount: 45000 }
        ]
      }
    ]
  };

  const LAKE_BASIN_D = "M641.468 174.285C640.021 174.101 639.741 174.204 638.124 174.158C637.373 174.138 637.208 174.386 636.448 174.11C635.751 173.857 635.231 174.127 634.553 174.257C633.957 174.371 633.366 174.378 632.768 174.468C632.418 174.521 632.027 174.372 631.648 174.389C631.402 174.4 630.597 174.358 630.444 174.431C630.201 174.546 630.118 174.725 629.819 174.747C629.141 174.798 629.009 174.675 628.389 174.537C627.606 174.364 626.657 174.891 625.792 174.954C625.175 174.998 624.577 174.866 623.964 174.882C623.228 174.901 622.506 174.866 621.768 174.895C621.294 174.914 620.822 174.965 620.348 174.974C619.342 174.993 619.211 174.794 619.435 175.688C619.386 175.698 619.337 175.707 619.288 175.717C618.884 175.653 618.485 175.567 618.085 175.487C617.03 175.273 615.051 175.301 613.978 175.541C613.489 175.65 613.296 175.865 612.93 176.222C612.683 176.268 612.433 176.296 612.182 176.308C605.153 176.631 598.142 177.298 591.106 177.529C588.144 177.626 585.19 177.896 582.227 177.978C570.543 178.301 557.378 178.561 545.408 177.613C541.244 177.284 538.768 177.395 534.044 176.904C527.452 176.22 520.877 175.348 514.392 173.982C509.058 172.859 503.661 171.846 498.289 170.919C494.453 170.257 490.56 170.006 486.686 169.622C483.254 169.282 479.596 169.221 476.152 169.307C471.712 169.417 467.312 170.075 462.894 170.536C462.724 170.554 462.555 170.581 462.388 170.614C459.004 171.289 455.579 171.77 452.241 172.643C447.887 173.781 443.488 174.763 439.218 176.185C427.647 180.038 416.075 184.019 405.219 189.574C398.917 192.798 391.746 196.297 385.539 200.16C375.056 206.684 364.598 213.217 353.897 219.38C353.895 219.381 353.435 219.641 353.433 219.642C352.87 219.977 352.286 220.274 351.705 220.577C340.922 226.206 330.041 231.581 319.1 236.896C309.749 241.439 300.494 246.189 291.228 250.905C286.854 253.131 281.336 256.168 277.104 258.682C273.995 260.529 270.875 262.357 267.882 264.387C257.371 271.516 249.362 277.809 240.665 286.683C232.915 294.591 225.446 303.237 218.501 311.928C213.59 318.073 208.932 324.409 204.275 330.749C202.021 333.818 199.971 337.022 197.952 340.25C197.787 340.514 197.646 340.801 197.391 340.979C196.232 341.467 196.462 341.538 195.889 342.452C195.521 343.039 195.101 343.594 194.737 344.184C194.562 344.467 194.49 344.782 194.307 345.062C193.934 345.633 193.864 345.802 193.322 346.268C192.39 347.068 192.368 347.771 191.701 348.682C191.453 349.021 191.365 349.343 191.157 349.684C190.779 350.3 190.4 350.912 190.016 351.525C189.839 351.808 189.79 352.135 189.608 352.416C188.875 353.549 188.18 354.78 187.597 356.001C187.294 356.638 186.865 357.249 186.538 357.914C186.21 358.581 185.913 359.184 185.506 359.811C185.15 360.36 185.079 361.009 184.618 361.525C184.369 361.804 183.99 362.901 183.734 363.324C183.472 363.757 183.426 364.245 183.208 364.697C183.08 364.961 182.863 365.678 182.763 364.977C182.696 364.508 182.473 365.286 182.411 365.399C181.632 366.825 181.004 368.311 180.392 369.816C180.015 370.745 179.499 371.571 179.146 372.525C178.581 374.056 177.825 375.506 177.251 377.03C177.048 377.571 176.728 378.029 176.542 378.587C175.984 380.262 175.495 381.987 174.817 383.616C174.685 383.935 174.586 384.254 174.484 384.583C174.336 385.357 174.335 385.368 174.049 386.048C174.048 386.049 173.965 386.261 173.964 386.263C173.624 387.206 173.422 388.189 173.064 389.125C172.717 390.033 172.445 390.912 172.164 391.834C172.043 392.231 171.797 392.461 171.745 392.897C171.655 393.648 171.396 394.405 171.274 395.161C171.08 396.359 170.602 397.508 170.593 398.722C170.589 399.172 170.376 399.471 170.335 399.902C170.3 400.276 170.067 400.554 170.149 400.946C170.238 401.372 170.312 400.091 170.319 400.845C170.323 401.234 170.337 401.387 170.285 401.792C170.179 402.627 170.241 402.245 169.945 402.974C169.934 403.003 169.871 403.68 169.785 403.316C169.743 403.139 169.872 401.868 169.669 401.917C169.576 401.94 169.63 403.142 169.654 403.331C169.739 404.006 169.954 404.001 169.66 404.736C169.609 404.863 169.16 405.694 169.185 405.763C169.312 406.112 169.472 405.799 169.343 406.412C169.252 406.839 169.306 407.244 169.162 407.668C169.061 407.962 169.005 408.114 168.976 408.418C168.927 408.925 168.648 408.284 168.695 408.644C168.754 409.103 169.13 409.458 168.836 409.92C168.376 410.646 168.594 410.747 168.359 411.385C168.124 412.024 168.312 411.441 168.463 411.982C168.473 412.02 168.396 413.42 168.369 413.502C168.188 414.05 167.876 413.929 167.999 414.708C168.072 415.168 167.811 414.946 167.823 414.421C167.823 414.415 167.837 414.172 167.804 414.159C167.788 414.153 167.752 414.455 167.751 414.467C167.704 415.014 167.766 415.479 167.862 416.007C167.966 416.583 167.916 416.927 167.484 417.336C167.257 417.551 167.234 417.674 167.197 417.985C167.158 418.308 167.133 418.633 167.087 418.955C166.985 419.68 166.606 420.354 166.59 421.086C166.573 421.881 166.593 422.675 166.589 423.47C166.587 423.869 166.444 424.237 166.429 424.639C166.429 424.64 166.421 425.349 166.421 425.35C166.401 427.683 166.356 430.001 166.371 432.337C166.377 433.323 166.382 434.31 166.391 435.296C166.4 436.24 166.625 437.013 166.589 438.02C166.547 439.21 166.395 441.273 166.881 442.363C167.059 442.764 167.301 443.149 167.343 443.599C167.388 444.076 167.967 443.928 167.984 444.554C168.002 445.217 167.984 445.88 167.995 446.543C168.004 447.084 168.318 447.53 168.289 448.084C168.244 448.957 168.154 449.203 168.436 450.016C168.618 450.538 168.505 450.684 168.812 451.229C169.086 451.715 169.053 452.855 168.816 453.367C168.257 454.575 169.074 454.788 169.503 455.753C169.867 456.573 169.905 456.272 169.975 457.188C170.014 457.692 170.196 458.173 170.314 458.665C170.371 458.906 170.528 459.086 170.571 459.337C170.687 460.016 170.863 460.389 170.837 461.108C170.81 461.886 171.547 461.92 171.202 462.228C170.992 462.415 171.274 463.003 171.38 463.204C171.724 463.857 171.89 463.229 171.783 464.534C171.773 464.66 171.582 465.34 171.582 465.343C171.686 465.933 172.262 464.689 172.298 465.564C172.322 466.134 172.665 466.609 172.775 467.161C172.919 467.886 173.164 468.436 173.454 469.103C173.553 469.331 173.591 469.57 173.696 469.795C173.967 470.375 173.843 470.481 174.003 470.914C174.259 471.611 174.742 471.523 174.66 472.353C174.609 472.861 174.776 473.049 174.99 473.52C175.151 473.876 175.51 474.104 175.605 474.479C175.747 475.035 175.861 475.597 176 476.155C176.203 476.973 176.41 476.299 176.649 477.157C176.857 477.903 177.065 478.471 177.496 479.125C177.927 479.78 177.947 480.581 178.51 481.156C178.949 481.606 179.023 482.368 179.379 482.886C179.854 483.579 180.075 484.367 180.584 485.046C180.831 485.376 180.83 485.769 181.046 486.121C181.331 486.587 181.73 486.991 181.955 487.486C182.233 488.094 182.641 488.597 182.953 489.187C183.321 489.882 183.831 490.467 184.196 491.164C184.417 491.584 184.737 491.933 184.974 492.343C185.958 494.042 186.798 495.437 187.878 497.049C188.76 498.367 189.623 499.706 190.535 501.004C190.916 501.547 191.222 502.087 191.638 502.602C192.565 503.751 192.423 504.175 193.871 504.744C194.011 504.848 194.138 504.971 194.24 505.114C197.679 509.922 201.351 514.546 204.903 519.271C209.077 524.824 213.742 530.015 218.062 535.455C222.048 540.474 226.244 545.32 230.232 550.339C237.126 559.019 243.302 569.575 248.227 579.697C253.137 589.787 259.071 597.95 267.665 605.667C271.203 608.844 274.824 612.106 278.66 614.924C288.602 622.226 299.501 628.179 310.885 632.931C320.541 636.962 330.315 640.708 339.908 644.886C348.167 648.483 356.318 652.319 364.532 656.017C364.533 656.018 365.433 656.413 365.435 656.413C371.097 658.785 376.702 661.29 382.395 663.587C391.604 667.303 401.203 669.955 410.845 672.334C410.846 672.334 411.161 672.407 411.162 672.407C414.833 673.118 418.455 674.101 422.167 674.55C423.272 674.683 424.43 674.933 425.528 675.142C426.685 675.362 427.879 675.396 429.032 675.583C432.408 676.13 435.811 676.413 439.216 676.734C443.715 677.157 448.221 677.626 452.712 678.136C456.069 678.516 459.422 678.878 462.774 679.301C463.991 679.454 465.21 679.469 466.415 679.633C468.79 679.956 471.165 679.987 473.548 680.185C473.55 680.185 473.783 680.2 473.785 680.2C476.794 680.367 480.013 680.519 483.019 680.406C484.921 680.334 486.938 680.372 488.819 680.16C489.276 680.109 489.669 680.043 490.122 680.031C495.538 679.887 500.884 678.934 506.223 678.016C510.397 677.299 514.497 676.257 518.648 675.423C518.849 675.383 519.048 675.331 519.245 675.276C524.575 673.788 529.953 672.47 535.179 670.652C544.881 667.276 553.754 664.72 563.874 662.893C573.832 661.095 586.346 659.841 596.907 660.865C597.465 660.919 598.006 661.004 598.565 661.028C600.372 661.104 602.098 661.343 603.892 661.508C604.443 661.558 605 661.525 605.548 661.6C614.572 662.843 623.562 664.211 632.542 665.745C632.543 665.745 632.893 665.807 632.895 665.807C635.508 666.329 642.302 667.327 644.617 667.537C647.457 667.796 650.282 668.318 653.141 668.449C655.153 668.542 657.165 668.658 659.179 668.704C662.293 668.775 669.677 668.732 673.622 668.326C674.643 668.221 675.676 668.08 676.7 668.01C683.194 667.565 689.12 666.306 695.406 664.995C701.928 663.634 708.266 661.549 714.581 659.426C714.583 659.425 714.91 659.311 714.912 659.31C719.126 657.77 723.345 656.175 727.508 654.498C733.068 652.258 738.731 650.232 744.27 647.942C748.41 646.231 752.673 644.925 756.871 643.379C760.783 641.94 765.521 641.118 769.549 640.111C772.041 639.488 775.825 638.966 778.277 638.567C782.973 637.804 787.679 637.224 792.387 636.548C792.389 636.548 792.718 636.508 792.72 636.508C798.872 635.933 804.996 635.168 811.07 634.036C817.859 632.771 821.962 631.586 828.471 629.483C834.838 627.426 841.54 624.203 847.283 621.259C866.051 611.639 879.313 598.929 893.476 583.635C897.657 579.12 901.705 574.142 906.362 570.127C909.121 567.75 911.993 565.502 914.988 563.432C917.798 561.489 920.519 559.424 923.329 557.49C927.884 554.355 932.375 551.215 936.805 547.905C945.832 541.161 955.024 531.721 961.355 522.556C970.282 509.632 975.779 498.934 980.426 483.83C982.036 478.597 983.655 473.281 984.88 467.944C985.829 463.811 986.883 459.696 987.48 455.497C987.481 455.496 987.549 455.069 987.55 455.067C989.075 445.956 989.614 438.517 990.158 429.496C990.341 426.46 990.441 420.466 990.154 417.066C990.096 416.386 990.026 415.739 990.001 415.053C989.81 409.728 989.151 404.436 988.218 399.19C986.532 389.697 981.727 375.891 976.767 367.66C973.71 362.588 970.713 357.478 967.312 352.631C964.202 348.199 961.015 343.856 957.809 339.496C957.488 339.061 957.166 338.627 956.82 338.211C956.819 338.21 956.474 337.787 956.473 337.786C954.922 335.844 953.321 333.921 951.793 331.964C948.175 327.326 944.242 322.949 940.449 318.453C934.194 311.038 928.09 303.505 922.067 295.901C920.399 293.795 918.823 291.604 917.179 289.477C898.852 265.76 860.049 247.776 833.085 236.305C820.469 230.937 807.869 225.56 795.325 220.021C794.612 219.706 793.903 219.384 793.196 219.056C777.368 211.715 761.786 203.864 745.96 196.52C738.45 193.034 730.751 189.979 723.07 186.887C717.643 184.703 709.629 182.058 704.518 180.719C698.136 179.046 691.686 177.65 685.188 176.507C679.686 175.54 674.1 175.2 668.542 174.636C668.224 174.604 667.904 174.584 667.584 174.567C661.554 174.25 655.509 174.093 649.471 174.097C646.911 174.099 643.953 174.518 641.468 174.285Z";

let state = loadState();

  const $ = id => document.getElementById(id);

  const money = n =>
    new Intl.NumberFormat("en-AU", {
      style: "currency",
      currency: "AUD",
      maximumFractionDigits: 0
    }).format(n || 0);

  const uid = () =>
    "g-" + Math.random().toString(36).slice(2, 9);

  function loadState() {
    try {
      const saved = JSON.parse(localStorage.getItem(STORAGE_KEY));
      if (saved && saved.tiers) {
        // Schema migrations from older versions:
        if (saved.startingSavings === undefined) {
          saved.startingSavings = Number(saved.savings) || 20000;
        }
        if (saved.annualIncome === undefined) {
          const mult = periods[saved.period] || 1;
          saved.annualIncome = (Number(saved.income) || 100000) * mult;
        }
        if (saved.annualExpenses === undefined) {
          const mult = periods[saved.period] || 1;
          saved.annualExpenses = (Number(saved.expenses) || 50000) * mult;
        }
        if (!saved.view) saved.view = "simple";
        return { ...defaultState, ...saved };
      }
    } catch (e) {}
    return structuredClone(defaultState);
  }

  function persist() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
      const ind = $("saved-indicator");
      if (ind) ind.innerHTML = '<i></i> Saved in this browser';
    } catch (e) {}
  }

  function getAnnualRates() {
    const mult = periods[state.period] || 1;
    const annualIncome = Math.max(0, Number(state.annualIncome) || 0);
    const annualExpenses = Math.max(0, Number(state.annualExpenses) || 0);
    const startingSavings = Math.max(0, Number(state.startingSavings) || 0);
    const years = Math.min(80, Math.max(1, Number(state.years) || 1));
    const annualNet = annualIncome - annualExpenses;

    // Core formula: Total money available for goals =
    // [starting savings] + [Years into the future] * ([Income] - [Expenses])
    const totalAvailable = Math.max(0, startingSavings + (years * annualNet));

    return {
      mult,
      annualIncome,
      annualExpenses,
      startingSavings,
      years,
      annualNet,
      totalAvailable
    };
  }

  function calculate() {
    const {
      mult,
      annualIncome,
      annualExpenses,
      startingSavings,
      years,
      annualNet,
      totalAvailable
    } = getAnnualRates();

    let remaining = totalAvailable;
    const result = {};
    const tierTimes = [];

    for (const tier of state.tiers) {
      const goals = tier.goals.map(g => ({
        ...g,
        amount: Math.max(0, Number(g.amount) || 0),
        left: Math.max(0, Number(g.amount) || 0),
        funded: 0
      }));

      let tierBudget = remaining;
      let active = goals.filter(g => g.left > 0);

      // Split available money equally between unfinished goals in this tier
      while (active.length && tierBudget > 0.0001) {
        const share = tierBudget / active.length;
        const nextFinish = Math.min(...active.map(g => g.left));
        const spend = Math.min(share, nextFinish);

        active.forEach(g => {
          g.left -= spend;
          g.funded += spend;
        });

        tierBudget -= spend * active.length;
        active = active.filter(g => g.left > 0.0001);
      }

      const used = goals.reduce((s, g) => s + g.funded, 0);
      remaining = Math.max(0, remaining - used);

      goals.forEach(g => {
        result[g.id] = {
          pct: g.amount > 0 ? Math.min(100, (g.funded / g.amount) * 100) : 100,
          funded: g.funded,
          complete: g.amount > 0 && g.left < 0.01
        };
      });

      tierTimes.push({
        id: tier.id,
        complete: goals.length > 0 && goals.every(g => g.left < 0.01),
        used,
        total: goals.reduce((s, g) => s + g.amount, 0)
      });
    }

    return {
      rates: {
        mult,
        annualIncome,
        annualExpenses,
        startingSavings,
        years,
        annualNet,
        totalAvailable
      },
      result,
      tierTimes,
      remaining
    };
  }

  function update() {
    // Sync view mode classes
    document.body.className = state.view === "map" ? "theme-map" : "theme-simple";
    const btnSimple = $("view-simple");
    const btnMap = $("view-map");
    if (btnSimple) btnSimple.classList.toggle("active", state.view === "simple");
    if (btnMap) btnMap.classList.toggle("active", state.view === "map");

    const {
      rates,
      result,
      tierTimes,
      remaining
    } = calculate();

    const {
      mult,
      annualIncome,
      annualExpenses,
      startingSavings,
      years,
      annualNet,
      totalAvailable
    } = rates;

    const periodName = periodLabels[state.period] || "year";

    // Update Period Labels in the input cards
    const incomeLabel = $("income-period-label");
    if (incomeLabel) {
      incomeLabel.textContent = `take-home, per ${periodName}`;
    }

    const expensesLabel = $("expenses-period-label");
    if (expensesLabel) {
      expensesLabel.textContent = `average, per ${periodName}`;
    }

    // Cashflow line summaries
    const netRateEl = $("net-rate-copy");
    if (netRateEl) {
      netRateEl.textContent = `${money(annualNet)} / year`;
    }

    const cashflowStatus = $("cashflow-status");
    if (cashflowStatus) {
      if (annualNet >= 0) {
        cashflowStatus.innerHTML = `Total pool towards goals: <strong>${money(totalAvailable)}</strong> over ${years} years`;
      } else {
        const deficit = Math.abs(annualNet);
        cashflowStatus.innerHTML = `Expenses exceed income by <strong class="cashflow-deficit">${money(deficit)} / yr</strong> \u00B7 Depletes reserve`;
      }
    }

    // Landscape Source I: Mountain Spring Income
    const sourceIncome = $("source-income-amount");
    if (sourceIncome) {
      sourceIncome.textContent = `${money(annualIncome)} / yr`;
    }

    // Landscape Source II: Starting Savings Dam (opposite Income)
    const sourceDam = $("source-dam-amount");
    if (sourceDam) {
      sourceDam.textContent = money(startingSavings);
    }

    // Expense outflow card stats
    const branchExpense = $("branch-expense");
    if (branchExpense) {
      branchExpense.textContent = `${money(annualExpenses)} / year`;
    }

    const expenseWater = $("river-outflow");
    if (expenseWater) {
      expenseWater.className.baseVal = "river-seg " + (annualExpenses > 0 ? "river-active" : "");
    }

    // Journey summary
    const totalGoals = state.tiers.reduce((s, t) => s + t.goals.length, 0);
    const done = Object.values(result).filter(x => x.complete).length;
    const journeyEl = $("journey-summary");

    if (journeyEl) {
      journeyEl.textContent = totalGoals
        ? `${done} of ${totalGoals} goals reached \u00B7 ${money(remaining)} of funding unallocated`
        : "Add a goal to begin your journey.";
    }

    // Render Tiers and Lakes
    const tiersContainer = $("tiers");
    tiersContainer.innerHTML = "";

    state.tiers.forEach((tier, idx) => {
      const tierResult = tierTimes[idx] || { complete: false, total: 0 };
      const section = document.createElement("section");
      section.className = "tier";
      section.dataset.tier = tier.id;

      section.innerHTML = `
        <div class="tier-head">
          <span class="tier-index">TIER ${String(idx + 1).padStart(2, "0")}</span>
          <span class="tier-title">
            ${idx === 0 ? "First priorities" : idx === 1 ? "Next on the horizon" : "Further down the river"}
          </span>
          <span class="tier-state">
            ${tierResult.complete ? "\u2713 COMPLETE" : tier.goals.length ? `${money(tierResult.total)} target` : "EMPTY TIER"}
          </span>
          ${state.tiers.length > 1 ? '<button class="tier-delete" title="Remove empty tier" aria-label="Remove tier">\u00D7</button>' : ""}
        </div>
        <div class="lakes"></div>
        <div class="tier-foot">
          <span>${tier.goals.length} ${tier.goals.length === 1 ? "LAKE" : "LAKES"}</span>
          <strong>${tierResult.complete ? "ALL GOALS FUNDED" : `TIER TARGET \u00B7 ${money(tierResult.total)}`}</strong>
        </div>
      `;

      const lakes = section.querySelector(".lakes");

      if (!tier.goals.length) {
        lakes.innerHTML = '<div class="empty-tier">Drop a goal here, or add a new goal to this tier.</div>';
      }

      tier.goals.forEach((goal, gIdx) => {
        const r = result[goal.id] || { pct: 0, funded: 0, complete: false };

        const lake = document.createElement("div");
        lake.draggable = true;
        lake.dataset.goal = goal.id;
        lake.tabIndex = 0;
        lake.setAttribute("aria-label", `${goal.name}, ${Math.round(r.pct)} percent funded`);

        if (state.view === "map") {
          // MAP VIEW: Hand-drawn Tolkien Lake artwork
          const size =
            goal.amount >= 150000
              ? { w: 220, h: 140 }
              : goal.amount <= 35000
                ? { w: 150, h: 95 }
                : { w: 185, h: 118 };

          const rotations = [-4, 3, -3, 5, -2, 4];
          const rot = rotations[(idx + gIdx) % rotations.length];

          const waterH = Math.max(0, Math.min(511, (r.pct / 100) * 511));
          const waterY = 680 - waterH;

          lake.className = `lake-card ${r.complete ? "lake-achieved" : ""}`;
          lake.style.setProperty("--lake-width", size.w + "px");
          lake.style.setProperty("--lake-height", size.h + "px");
          lake.style.setProperty("--lake-rotation", rot + "deg");

          lake.innerHTML = `
            <div class="lake-graphic-wrap">
              <svg class="lake-graphic" viewBox="150 150 860 550">
                <defs>
                  <clipPath id="basin-clip-${goal.id}">
                    <path d="${LAKE_BASIN_D}" />
                  </clipPath>
                </defs>
                <path class="lake-basin-bg" d="${LAKE_BASIN_D}" />
                <g clip-path="url(#basin-clip-${goal.id})">
                  <rect class="lake-water-rect" x="140" y="${waterY}" width="880" height="${waterH}" />
                </g>
                <use href="#tolkien-lake" />
              </svg>
              ${r.complete ? '<div class="lake-crest" title="Goal reached!">\u2605</div>' : ''}
            </div>
            <div class="lake-info">
              <div class="lake-title-row">
                <span class="lake-name">${escapeHtml(goal.name)}</span>
                <div class="lake-actions" draggable="false">
                  <button type="button" class="edit-goal" draggable="false" title="Edit goal" aria-label="Edit ${escapeHtml(goal.name)}">\u270E</button>
                  <button type="button" class="remove-goal" draggable="false" title="Remove goal" aria-label="Remove ${escapeHtml(goal.name)}">\u00D7</button>
                </div>
              </div>
              <div class="lake-meta">
                <span class="lake-amount">${money(goal.amount)}</span>
                <span class="lake-status ${r.complete ? 'status-complete' : ''}">
                  ${r.complete ? '<span class="lake-badge">\u2605 REACHED</span>' : `${Math.round(r.pct)}% FUNDED`}
                </span>
              </div>
            </div>
          `;
        } else {
          // SIMPLE VIEW: Clean modern dashboard goal card
          lake.className = `simple-goal-card ${r.complete ? "goal-achieved" : ""}`;
          lake.innerHTML = `
            <div class="simple-goal-header">
              <span class="simple-goal-name">${escapeHtml(goal.name)}</span>
              <div class="lake-actions" draggable="false">
                <button type="button" class="edit-goal" draggable="false" title="Edit goal" aria-label="Edit ${escapeHtml(goal.name)}">\u270E</button>
                <button type="button" class="remove-goal" draggable="false" title="Remove goal" aria-label="Remove ${escapeHtml(goal.name)}">\u00D7</button>
              </div>
            </div>
            <div class="simple-goal-amount">${money(goal.amount)} target</div>
            <div class="simple-progress-bar">
              <div class="simple-progress-fill" style="width: ${r.pct}%;"></div>
            </div>
            <div class="simple-goal-footer">
              <span class="simple-goal-status">
                ${r.complete ? '<span class="lake-badge">\u2605 REACHED</span>' : `${money(r.funded)} funded`}
              </span>
              <span class="simple-goal-percent">${Math.round(r.pct)}%</span>
            </div>
          `;
        }

        lake.addEventListener("dragstart", e => {
          if (e.target.closest(".lake-actions")) {
            e.preventDefault();
            return;
          }
          e.dataTransfer.setData("text/plain", goal.id);
          e.dataTransfer.effectAllowed = "move";
          lake.classList.add("dragging");
        });

        lake.addEventListener("dragend", () => {
          lake.classList.remove("dragging");
        });

        const remBtn = lake.querySelector(".remove-goal");
        if (remBtn) {
          remBtn.addEventListener("click", e => {
            e.preventDefault();
            e.stopPropagation();
            removeGoal(goal.id);
          });
        }

        const edBtn = lake.querySelector(".edit-goal");
        if (edBtn) {
          edBtn.addEventListener("click", e => {
            e.preventDefault();
            e.stopPropagation();
            editGoal(goal.id);
          });
        }

        lakes.appendChild(lake);
      });

      section.querySelector(".tier-delete")?.addEventListener("click", () => {
        if (tier.goals.length) {
          alert("Move or remove the goals in this tier before deleting it.");
          return;
        }
        state.tiers = state.tiers.filter(t => t.id !== tier.id);
        commit();
      });

      section.addEventListener("dragover", e => {
        e.preventDefault();
        section.classList.add("drag-over");
      });

      section.addEventListener("dragleave", e => {
        if (!section.contains(e.relatedTarget)) {
          section.classList.remove("drag-over");
        }
      });

      section.addEventListener("drop", e => {
        e.preventDefault();
        section.classList.remove("drag-over");
        moveGoal(e.dataTransfer.getData("text/plain"), tier.id);
      });

      tiersContainer.appendChild(section);
    });

    // Update main river water strokeDashoffset based on funding progress
    const totalGoalsAmount = state.tiers.reduce(
      (sum, t) => sum + t.goals.reduce((s, g) => s + (Number(g.amount) || 0), 0),
      0
    );
    const totalFunded = Object.values(result).reduce((s, g) => s + g.funded, 0);

    // Main water flow is rendered through the connected SVG river network

    // Dynamically draw and animate connected SVG rivers to each tier and lake
    function updateRiverNetwork() {
      const netGroup = $("dynamic-river-network");
      if (!netGroup) return;

      netGroup.innerHTML = "";

      // In Simple View, skip river SVG calculations
      if (state.view === "simple") {
        return;
      }

      let currentWater = totalAvailable;

      // Update source rivers and confluence
      const confRiver = $("river-confluence");
      if (confRiver) {
        confRiver.className.baseVal = "river-seg " + (totalAvailable > 0 ? (tierTimes[0]?.complete ? "river-complete" : "river-active") : "");
      }

      state.tiers.forEach((tier, idx) => {
        const tierResult = tierTimes[idx] || { complete: false, total: 0 };
        const tierHasMoney = tier.goals.some(g => (result[g.id]?.pct || 0) > 0);
        const tierStatus = tierResult.complete ? "river-complete" : (tierHasMoney ? "river-active" : "");

        if (idx === 0) {
          // Tier 1 branching rivers (connects directly to Tier 1 lakes!)
          if (tier.goals.length >= 2) {
            // Left branch connecting to left lake
            const leftGoal = tier.goals[0];
            const leftComplete = (result[leftGoal?.id]?.pct || 0) >= 100;
            const leftActive = (result[leftGoal?.id]?.pct || 0) > 0;
            const leftStatus = leftComplete ? "river-complete" : (leftActive ? "river-active" : "");

            // Right branch connecting to right lake
            const rightGoal = tier.goals[tier.goals.length - 1];
            const rightComplete = (result[rightGoal?.id]?.pct || 0) >= 100;
            const rightActive = (result[rightGoal?.id]?.pct || 0) > 0;
            const rightStatus = rightComplete ? "river-complete" : (rightActive ? "river-active" : "");

            netGroup.innerHTML += `
              <g class="river-seg ${leftStatus}" id="tier1-left-branch" transform="translate(515, 465) scale(-0.25, 0.25)">
                <use href="#tolkien-river-branching" />
              </g>
              <g class="river-seg ${rightStatus}" id="tier1-right-branch" transform="translate(410, 465) scale(0.25, 0.25)">
                <use href="#tolkien-river-branching" />
              </g>
            `;
          } else if (tier.goals.length === 1) {
            netGroup.innerHTML += `
              <g class="river-seg ${tierStatus}" id="tier1-branch" transform="translate(410, 465) scale(0.25, 0.25)">
                <use href="#tolkien-river-branching" />
              </g>
            `;
          }

          // Connecting river from Tier 1 to Tier 2
          if (state.tiers.length > 1) {
            const t1t2Status = tierResult.complete ? (tierTimes[1]?.complete ? "river-complete" : (tierTimes[1]?.total > 0 && currentWater > tierResult.total ? "river-active" : "")) : "";
            netGroup.innerHTML += `
              <g class="river-seg ${t1t2Status}" id="river-tier1-tier2" transform="translate(405, 715) scale(0.22, 0.25)">
                <use href="#tolkien-river-straight" />
              </g>
            `;
          }
        } else if (idx === 1) {
          // Tier 2 branching river (connects directly to Tier 2 lake!)
          netGroup.innerHTML += `
            <g class="river-seg ${tierStatus}" id="tier2-branch" transform="translate(520, 965) scale(-0.25, 0.25)">
              <use href="#tolkien-river-branching" />
            </g>
          `;

          // Connecting river from Tier 2 to Tier 3
          if (state.tiers.length > 2) {
            const t2t3Status = tierResult.complete ? (tierTimes[2]?.complete ? "river-complete" : (tierTimes[2]?.total > 0 && currentWater > (tierTimes[0].total + tierTimes[1].total) ? "river-active" : "")) : "";
            netGroup.innerHTML += `
              <g class="river-seg ${t2t3Status}" id="river-tier2-tier3" transform="translate(405, 1215) scale(0.22, 0.22)">
                <use href="#tolkien-river-straight" />
              </g>
            `;
          }
        } else if (idx === 2) {
          // Tier 3 branching river (connects directly to Tier 3 lake!)
          netGroup.innerHTML += `
            <g class="river-seg ${tierStatus}" id="tier3-branch" transform="translate(410, 1215) scale(0.25, 0.25)">
              <use href="#tolkien-river-branching" />
            </g>
          `;
        }
      });
    }

    updateRiverNetwork();

    // Update period toggle button states
    document.querySelectorAll("[data-period]").forEach(b => {
      b.classList.toggle("active", b.dataset.period === state.period);
    });

    // Display values converted to current active period
    const displayIncome = Math.round(annualIncome / mult);
    const displayExpenses = Math.round(annualExpenses / mult);

    const inputsToSync = [
      { id: "income", val: displayIncome },
      { id: "starting-savings", val: startingSavings },
      { id: "expenses", val: displayExpenses },
      { id: "years", val: years }
    ];

    inputsToSync.forEach(({ id, val }) => {
      const el = $(id);
      if (el && document.activeElement !== el) {
        el.value = val;
      }
    });

    persist();
  }

  function escapeHtml(s) {
    return String(s).replace(/[&<>"']/g, c => ({
      "&": "&amp;",
      "<": "&lt;",
      ">": "&gt;",
      '"': "&quot;",
      "'": "&#39;"
    }[c]));
  }

  function commit() {
    update();
  }

  function setPeriod(newPeriod) {
    if (newPeriod === state.period) return;
    state.period = newPeriod;
    commit();
  }

  function removeGoal(id) {
    state.tiers.forEach(t => {
      t.goals = t.goals.filter(g => g.id !== id);
    });
    state.tiers = state.tiers.filter((t, i) => t.goals.length || i === 0);
    commit();
  }

  function moveGoal(id, tierId) {
    let goal = null;
    state.tiers.forEach(t => {
      const i = t.goals.findIndex(g => g.id === id);
      if (i >= 0) {
        goal = t.goals.splice(i, 1)[0];
      }
    });

    if (!goal) return;

    const target = state.tiers.find(t => t.id === tierId);
    if (target) {
      target.goals.push(goal);
    }

    state.tiers = state.tiers.filter((t, i) => t.goals.length || i === 0);
    commit();
  }

  let editingGoalId = null;

  function editGoal(id) {
    openDialog(id);
  }

  function openDialog(goalId = null) {
    if (typeof goalId !== "string") {
      goalId = null;
    }
    editingGoalId = goalId;
    const dialogTitle = $("dialog-title");
    const confirmBtn = $("create-goal");
    const select = $("new-goal-tier");
    select.innerHTML = "";

    state.tiers.forEach((t, i) => {
      const o = document.createElement("option");
      o.value = t.id;
      o.textContent = `Tier ${i + 1}`;
      select.appendChild(o);
    });

    const opt = document.createElement("option");
    opt.value = "__new";
    opt.textContent = "+ Create a new tier";
    select.appendChild(opt);

    if (goalId) {
      let currentTierId = null;
      let goal = null;
      for (const t of state.tiers) {
        const found = t.goals.find(g => g.id === goalId);
        if (found) {
          goal = found;
          currentTierId = t.id;
          break;
        }
      }

      if (goal) {
        if (dialogTitle) dialogTitle.textContent = "EDIT SAVINGS GOAL";
        if (confirmBtn) confirmBtn.textContent = "Save changes";
        $("new-goal-name").value = goal.name;
        $("new-goal-amount").value = goal.amount;
        select.value = currentTierId;
      }
    } else {
      if (dialogTitle) dialogTitle.textContent = "NEW SAVINGS GOAL";
      if (confirmBtn) confirmBtn.textContent = "Add goal";
      $("new-goal-name").value = "";
      $("new-goal-amount").value = "";
      if (state.tiers[0]) select.value = state.tiers[0].id;
    }

    $("goal-dialog").showModal();
    $("new-goal-name").focus();
  }

  function addTier() {
    state.tiers.push({
      id: uid(),
      goals: []
    });
    commit();
  }

  // Add/Edit goal modal form
  $("goal-form").addEventListener("submit", e => {
    e.preventDefault();

    const name = $("new-goal-name").value.trim();
    const amount = Number($("new-goal-amount").value);
    const tierId = $("new-goal-tier").value;

    if (!name || !(amount > 0)) return;

    if (editingGoalId && typeof editingGoalId === "string") {
      let oldTier = null;
      let goal = null;
      for (const t of state.tiers) {
        const idx = t.goals.findIndex(g => g.id === editingGoalId);
        if (idx !== -1) {
          goal = t.goals[idx];
          oldTier = t;
          if (tierId !== t.id) {
            t.goals.splice(idx, 1);
          }
          break;
        }
      }

      if (goal) {
        goal.name = name;
        goal.amount = amount;
        if (oldTier && tierId !== oldTier.id) {
          if (tierId === "__new") {
            state.tiers.push({ id: uid(), goals: [goal] });
          } else {
            const targetTier = state.tiers.find(t => t.id === tierId);
            if (targetTier) {
              targetTier.goals.push(goal);
            }
          }
          state.tiers = state.tiers.filter((t, i) => t.goals.length || i === 0);
        }
      }
      editingGoalId = null;
    } else {
      // Adding a new goal
      const newGoal = {
        id: uid(),
        name,
        amount
      };

      if (tierId === "__new") {
        state.tiers.push({ id: uid(), goals: [newGoal] });
      } else {
        let targetTier = state.tiers.find(t => t.id === tierId);
        if (!targetTier) {
          if (!state.tiers.length) {
            state.tiers.push({ id: uid(), goals: [] });
          }
          targetTier = state.tiers[0];
        }
        targetTier.goals.push(newGoal);
      }
    }

    $("goal-dialog").close();
    $("goal-form").reset();
    commit();
  });

  $("goal-dialog").addEventListener("close", () => {
    editingGoalId = null;
    $("goal-form").reset();
  });

  // Financial inputs event listeners: trigger recalculation on every input keystroke
  const inputEl = $("income");
  if (inputEl) {
    inputEl.addEventListener("input", e => {
      const mult = periods[state.period] || 1;
      const val = Math.max(0, Number(e.target.value) || 0);
      state.annualIncome = val * mult;
      commit();
    });
  }

  const savingsEl = $("starting-savings");
  if (savingsEl) {
    savingsEl.addEventListener("input", e => {
      state.startingSavings = Math.max(0, Number(e.target.value) || 0);
      commit();
    });
  }

  const expensesEl = $("expenses");
  if (expensesEl) {
    expensesEl.addEventListener("input", e => {
      const mult = periods[state.period] || 1;
      const val = Math.max(0, Number(e.target.value) || 0);
      state.annualExpenses = val * mult;
      commit();
    });
  }

  const yearsEl = $("years");
  if (yearsEl) {
    yearsEl.addEventListener("input", e => {
      const val = Math.max(1, Number(e.target.value) || 1);
      state.years = Math.min(80, val);
      commit();
    });
  }

  // View mode selector buttons (Simple vs Map)
  $("view-simple")?.addEventListener("click", () => {
    state.view = "simple";
    commit();
  });
  $("view-map")?.addEventListener("click", () => {
    state.view = "map";
    commit();
  });

  // Period selector buttons
  document.querySelectorAll("[data-period]").forEach(b => {
    b.addEventListener("click", () => {
      setPeriod(b.dataset.period);
    });
  });

  // Add goal and tier buttons
  $("add-goal").addEventListener("click", () => openDialog());
  $("add-tier").addEventListener("click", addTier);

  // Drag and drop goal to bottom drop zone to create a new tier
  const dropZone = $("drop-zone");
  dropZone.addEventListener("dragover", e => {
    e.preventDefault();
    dropZone.classList.add("drag-over");
  });

  dropZone.addEventListener("dragleave", () => {
    dropZone.classList.remove("drag-over");
  });

  dropZone.addEventListener("drop", e => {
    e.preventDefault();
    dropZone.classList.remove("drag-over");

    const id = e.dataTransfer.getData("text/plain");
    if (!id) return;

    let goal = null;
    for (const t of state.tiers) {
      const i = t.goals.findIndex(g => g.id === id);
      if (i >= 0) {
        goal = t.goals.splice(i, 1)[0];
        break;
      }
    }

    if (goal) {
      state.tiers.push({
        id: uid(),
        goals: [goal]
      });
      state.tiers = state.tiers.filter((t, i) => t.goals.length || i === 0);
      commit();
    }
  });

  // Reset to default example data
  $("reset").addEventListener("click", () => {
    if (confirm("Reset the map to the example goals?")) {
      state = structuredClone(defaultState);
      commit();
    }
  });

  // Initial render
  update();

})();

