import { routesWithPages } from "./routes";

type BlockMap = Record<string, (props: any) => string>;

export function generatePage (
  PageComponent: (props: any) => string,
  blocks: BlockMap = {}
)  {
  return (props: any) => {
    const resolvedBlocks: Record<string, string> = {};

    for (const [key, blockFn] of Object.entries(blocks)) {
      resolvedBlocks[key] = blockFn(props);
    }

    return PageComponent({
      ...props,
      ...resolvedBlocks,
    });
  };
};

export const getPathRoute = (path: string) => {
  const target = routesWithPages.find((r) => r.route.match(path));
  if (target) {
    const params = target.route.match(path);
    return {
      page: target.page,
      route: target.route,
      params,
    };
  }
  return null;
};

export const render = (path: string) => {
  let result = "<h1>404</h1>";

  const pathRoute = getPathRoute(path);

  if (pathRoute) {
    const { page, params } = pathRoute;
    result = page(params as Record<string, any>);
  }

  const app = document.querySelector("#app");
  if (app) app.innerHTML = result;
};

export const goTo = (path: string) => {
  window.history.pushState({ path }, path, path);
  render(path);
};

export const getRouterParams = () => {
  const url = new URL(window.location.href).pathname;
  return getPathRoute(url);
};

const initRouter = () => {
  window.addEventListener("popstate", () => {
    render(new URL(window.location.href).pathname);
  });
  document.querySelectorAll('[href^="/"]').forEach((el) => {
    el.addEventListener("click", (e) => {
      e.preventDefault();
      if (!e.target || !("href" in e.target)) return;

      const { pathname: path } = new URL(e.target.href as string);
      goTo(path);
    });
  });
  render(new URL(window.location.href).pathname);
};

export function compileRoute(pattern: string) {
  const paramNames: string[] = [];
  let regexSource = "^";

  for (let i = 0; i < pattern.length; i++) {
    const ch = pattern[i];
    if (ch === ":") {
      let name = "";
      i++;
      while (i < pattern.length && /[A-Za-z0-9_]/.test(pattern[i])) {
        name += pattern[i++];
      }
      i--;
      paramNames.push(name);
      regexSource += "([^/]+)";
    } else if (ch === "*") {
      let name = "";
      i++;
      while (i < pattern.length && /[A-Za-z0-9_]/.test(pattern[i])) {
        name += pattern[i++];
      }
      i--;
      paramNames.push(name);
      regexSource += "(.*)";
    } else {
      regexSource += ch.replace(/[-/\\^$*+?.()|[\]{}]/g, "\\$&");
    }
  }

  regexSource += "$";
  const regex = new RegExp(regexSource);

  return {
    match(path: string) {
      const m = path.match(regex);
      if (!m) return null;
      const params: Record<string, string> = {};
      paramNames.forEach((name, idx) => {
        params[name] = m[idx + 1];
      });
      return params;
    },
    reverse(params: Record<string, string>) {
      let url = "";
      for (let i = 0; i < pattern.length; i++) {
        const ch = pattern[i];
        if (ch === ":") {
          let name = "";
          i++;
          while (i < pattern.length && /[A-Za-z0-9_]/.test(pattern[i])) {
            name += pattern[i++];
          }
          i--;
          url += params[name];
        } else if (ch === "*") {
          let name = "";
          i++;
          while (i < pattern.length && /[A-Za-z0-9_]/.test(pattern[i])) {
            name += pattern[i++];
          }
          i--;
          url += params[name];
        } else {
          url += ch;
        }
      }
      return url;
    },
  };
}

export default initRouter;
