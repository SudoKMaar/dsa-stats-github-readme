import { themes } from "@/lib/themes";
import { scrapeCodolio } from "@/app/actions";
import { codolioSVGTemplate } from "@/components/codolio-svg-template";

type Params = {
  username: string;
};

type ThemeName = keyof typeof themes;
type ColorName = keyof (typeof themes)[ThemeName];

// Colors are written into the SVG as they come, so only these shapes are let
// through: hex, a color name, rgb() or hsl().
const CSS_COLOR =
  /^(#[0-9a-f]{3,8}|[a-z]{1,30}|(rgb|hsl)a?\([\w ,.%/-]{1,32}\))$/i;

export async function GET(
  request: Request,
  context: { params: Promise<Params> }
) {
  const url = new URL(request.url);
  const themeName = url.searchParams.get("theme") ?? "default";
  // An unknown theme name falls back to the default theme.
  const predefinedTheme = Object.prototype.hasOwnProperty.call(themes, themeName)
    ? themes[themeName as ThemeName]
    : themes.default;
  const color = (name: ColorName) => {
    const value = url.searchParams.get(name);
    return value && CSS_COLOR.test(value) ? value : predefinedTheme[name];
  };
  const customTheme = {
    primary: color("primary"),
    secondary: color("secondary"),
    tertiary: color("tertiary"),
    quaternary: color("quaternary"),
    quinary: color("quinary"),
    text: color("text"),
  };

  const username = (await context.params).username;

  try {
    const codolioStats = await scrapeCodolio({ username });
    if ("error" in codolioStats) {
      return new Response(codolioStats.error, { status: codolioStats.status });
    }
    const { totalQuestions, totalContests, awards } = codolioStats;
    const svg = codolioSVGTemplate(
      username,
      totalQuestions,
      totalContests,
      awards,
      customTheme
    );

    return new Response(svg, {
      headers: {
        "Content-Type": "image/svg+xml",
      },
    });
  } catch (error: any) {
    console.error(`Unexpected error: ${error.message}`);
    return new Response("Internal Server Error", { status: 500 });
  }
}
