export type ThemeName = "stone" | "green" | "red" | "blue" | "orange" | "purple" | "yellow" | "black" | "white";

export interface Theme {
  name: ThemeName;
  label: string;
  colors: {
    light: Record<string, string>;
    dark: Record<string, string>;
  };
  gradients: {
    light: string[];
    dark: string[];
  };
  textColors: {
    light: {
      primary: string;
      secondary: string;
      muted: string;
    };
    dark: {
      primary: string;
      secondary: string;
      muted: string;
    };
  };
}

export const themes: Theme[] = [
  {
    name: "stone",
    label: "Natural",
    colors: {
      light: {
        primary: "oklch(0.216 0.006 56.043)",
        primaryForeground: "oklch(0.985 0.001 106.423)",
        ring: "oklch(0.709 0.01 56.259)",
      },
      dark: {
        primary: "oklch(0.923 0.003 48.717)",
        primaryForeground: "oklch(0.216 0.006 56.043)",
        ring: "oklch(0.553 0.013 58.071)",
      },
    },
    gradients: {
      light: ["oklch(0.98 0.002 50)", "oklch(0.95 0.003 55)", "oklch(0.92 0.004 60)"],
      dark: ["oklch(0.18 0.005 50)", "oklch(0.22 0.006 55)", "oklch(0.25 0.007 60)"],
    },
    textColors: {
      light: {
        primary: "oklch(0.147 0.004 49.25)",
        secondary: "oklch(0.4 0.01 50)",
        muted: "oklch(0.553 0.013 58.071)",
      },
      dark: {
        primary: "oklch(0.985 0.001 106.423)",
        secondary: "oklch(0.85 0.005 50)",
        muted: "oklch(0.709 0.01 56.259)",
      },
    },
  },
  {
    name: "green",
    label: "Green",
    colors: {
      light: {
        primary: "oklch(0.457 0.179 142.495)",
        primaryForeground: "oklch(0.985 0.001 106.423)",
        ring: "oklch(0.457 0.179 142.495)",
      },
      dark: {
        primary: "oklch(0.6 0.15 142.495)",
        primaryForeground: "oklch(0.147 0.004 49.25)",
        ring: "oklch(0.6 0.15 142.495)",
      },
    },
    gradients: {
      light: ["oklch(0.97 0.02 140)", "oklch(0.94 0.05 142)", "oklch(0.91 0.08 145)"],
      dark: ["oklch(0.2 0.08 140)", "oklch(0.25 0.1 142)", "oklch(0.3 0.12 145)"],
    },
    textColors: {
      light: {
        primary: "oklch(0.2 0.05 140)",
        secondary: "oklch(0.35 0.06 142)",
        muted: "oklch(0.5 0.04 145)",
      },
      dark: {
        primary: "oklch(0.95 0.02 140)",
        secondary: "oklch(0.85 0.03 142)",
        muted: "oklch(0.7 0.02 145)",
      },
    },
  },
  {
    name: "red",
    label: "Red",
    colors: {
      light: {
        primary: "oklch(0.577 0.245 27.325)",
        primaryForeground: "oklch(0.985 0.001 106.423)",
        ring: "oklch(0.577 0.245 27.325)",
      },
      dark: {
        primary: "oklch(0.704 0.191 22.216)",
        primaryForeground: "oklch(0.147 0.004 49.25)",
        ring: "oklch(0.704 0.191 22.216)",
      },
    },
    gradients: {
      light: ["oklch(0.97 0.03 25)", "oklch(0.94 0.06 27)", "oklch(0.91 0.09 30)"],
      dark: ["oklch(0.2 0.1 25)", "oklch(0.25 0.12 27)", "oklch(0.3 0.14 30)"],
    },
    textColors: {
      light: {
        primary: "oklch(0.25 0.08 25)",
        secondary: "oklch(0.4 0.1 27)",
        muted: "oklch(0.55 0.08 30)",
      },
      dark: {
        primary: "oklch(0.95 0.05 25)",
        secondary: "oklch(0.85 0.06 27)",
        muted: "oklch(0.75 0.05 30)",
      },
    },
  },
  {
    name: "blue",
    label: "Blue",
    colors: {
      light: {
        primary: "oklch(0.488 0.243 264.376)",
        primaryForeground: "oklch(0.985 0.001 106.423)",
        ring: "oklch(0.488 0.243 264.376)",
      },
      dark: {
        primary: "oklch(0.6 0.2 264.376)",
        primaryForeground: "oklch(0.147 0.004 49.25)",
        ring: "oklch(0.6 0.2 264.376)",
      },
    },
    gradients: {
      light: ["oklch(0.97 0.02 260)", "oklch(0.94 0.05 264)", "oklch(0.91 0.08 268)"],
      dark: ["oklch(0.2 0.08 260)", "oklch(0.25 0.1 264)", "oklch(0.3 0.12 268)"],
    },
    textColors: {
      light: {
        primary: "oklch(0.2 0.08 260)",
        secondary: "oklch(0.35 0.1 264)",
        muted: "oklch(0.5 0.06 268)",
      },
      dark: {
        primary: "oklch(0.95 0.05 260)",
        secondary: "oklch(0.85 0.06 264)",
        muted: "oklch(0.75 0.04 268)",
      },
    },
  },
  {
    name: "orange",
    label: "Orange",
    colors: {
      light: {
        primary: "oklch(0.646 0.222 41.116)",
        primaryForeground: "oklch(0.985 0.001 106.423)",
        ring: "oklch(0.646 0.222 41.116)",
      },
      dark: {
        primary: "oklch(0.75 0.25 41.116)",
        primaryForeground: "oklch(0.147 0.004 49.25)",
        ring: "oklch(0.75 0.25 41.116)",
      },
    },
    gradients: {
      light: ["oklch(0.97 0.03 40)", "oklch(0.94 0.06 42)", "oklch(0.91 0.09 45)"],
      dark: ["oklch(0.2 0.1 40)", "oklch(0.25 0.12 42)", "oklch(0.3 0.14 45)"],
    },
    textColors: {
      light: {
        primary: "oklch(0.25 0.1 40)",
        secondary: "oklch(0.4 0.12 42)",
        muted: "oklch(0.55 0.1 45)",
      },
      dark: {
        primary: "oklch(0.95 0.08 40)",
        secondary: "oklch(0.85 0.1 42)",
        muted: "oklch(0.75 0.08 45)",
      },
    },
  },
  {
    name: "purple",
    label: "Purple",
    colors: {
      light: {
        primary: "oklch(0.398 0.07 227.392)",
        primaryForeground: "oklch(0.985 0.001 106.423)",
        ring: "oklch(0.398 0.07 227.392)",
      },
      dark: {
        primary: "oklch(0.6 0.2 280)",
        primaryForeground: "oklch(0.147 0.004 49.25)",
        ring: "oklch(0.6 0.2 280)",
      },
    },
    gradients: {
      light: ["oklch(0.97 0.02 225)", "oklch(0.94 0.05 230)", "oklch(0.91 0.08 235)"],
      dark: ["oklch(0.2 0.08 225)", "oklch(0.25 0.1 230)", "oklch(0.3 0.12 235)"],
    },
    textColors: {
      light: {
        primary: "oklch(0.25 0.06 225)",
        secondary: "oklch(0.4 0.08 230)",
        muted: "oklch(0.55 0.06 235)",
      },
      dark: {
        primary: "oklch(0.95 0.05 225)",
        secondary: "oklch(0.85 0.07 230)",
        muted: "oklch(0.75 0.05 235)",
      },
    },
  },
  {
    name: "yellow",
    label: "Yellow",
    colors: {
      light: {
        primary: "oklch(0.828 0.189 84.429)",
        primaryForeground: "oklch(0.147 0.004 49.25)",
        ring: "oklch(0.828 0.189 84.429)",
      },
      dark: {
        primary: "oklch(0.85 0.2 84.429)",
        primaryForeground: "oklch(0.147 0.004 49.25)",
        ring: "oklch(0.85 0.2 84.429)",
      },
    },
    gradients: {
      light: ["oklch(0.97 0.03 80)", "oklch(0.94 0.06 85)", "oklch(0.91 0.09 90)"],
      dark: ["oklch(0.2 0.1 80)", "oklch(0.25 0.12 85)", "oklch(0.3 0.14 90)"],
    },
    textColors: {
      light: {
        primary: "oklch(0.25 0.1 80)",
        secondary: "oklch(0.4 0.12 85)",
        muted: "oklch(0.55 0.1 90)",
      },
      dark: {
        primary: "oklch(0.95 0.08 80)",
        secondary: "oklch(0.85 0.1 85)",
        muted: "oklch(0.75 0.08 90)",
      },
    },
  },
  {
    name: "black",
    label: "Black",
    colors: {
      light: {
        primary: "oklch(0.2 0 0)",
        primaryForeground: "oklch(0.98 0 0)",
        ring: "oklch(0.5 0 0)",
      },
      dark: {
        primary: "oklch(0.98 0 0)",
        primaryForeground: "oklch(0.2 0 0)",
        ring: "oklch(0.7 0 0)",
      },
    },
    gradients: {
      light: ["oklch(0.15 0 0)", "oklch(0.18 0 0)", "oklch(0.2 0 0)"],
      dark: ["oklch(0.05 0 0)", "oklch(0.08 0 0)", "oklch(0.1 0 0)"],
    },
    textColors: {
      light: {
        primary: "oklch(0.98 0 0)",
        secondary: "oklch(0.85 0 0)",
        muted: "oklch(0.7 0 0)",
      },
      dark: {
        primary: "oklch(0.98 0 0)",
        secondary: "oklch(0.85 0 0)",
        muted: "oklch(0.7 0 0)",
      },
    },
  },
  {
    name: "white",
    label: "White",
    colors: {
      light: {
        primary: "oklch(0.2 0 0)",
        primaryForeground: "oklch(0.98 0 0)",
        ring: "oklch(0.5 0 0)",
      },
      dark: {
        primary: "oklch(0.98 0 0)",
        primaryForeground: "oklch(0.2 0 0)",
        ring: "oklch(0.7 0 0)",
      },
    },
    gradients: {
      light: ["oklch(0.98 0 0)", "oklch(0.95 0 0)", "oklch(0.92 0 0)"],
      dark: ["oklch(0.95 0 0)", "oklch(0.97 0 0)", "oklch(0.98 0 0)"],
    },
    textColors: {
      light: {
        primary: "oklch(0.15 0 0)",
        secondary: "oklch(0.3 0 0)",
        muted: "oklch(0.5 0 0)",
      },
      dark: {
        primary: "oklch(0.15 0 0)",
        secondary: "oklch(0.3 0 0)",
        muted: "oklch(0.5 0 0)",
      },
    },
  },
];

