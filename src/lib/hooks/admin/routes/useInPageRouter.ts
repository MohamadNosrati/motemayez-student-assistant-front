import {
  matchPath,
  useLocation,
  useNavigate,
  useParams,
} from "react-router-dom";

export function useInPageRouter(pageName: any, DC: any) {
  if (pageName === undefined) return [];

  const navigate = useNavigate();
  const params = useParams();
  const location = useLocation();

  const newpars = Object.assign({ page: pageName }, params);
  if (JSON.stringify(newpars) !== JSON.stringify($data.uriParamsReact)) {
    // reset data context
    // DC?.page?.reset.membersActivityMonitorPage();
  }
  $data.uriParamsReact = newpars;

  const goto = (
    { page, param1, param2, param3, section, view, tab, url }: any,
    state: any,
  ) => {
    if (tab && !view) view = "no";

    url = url
      ? url.replace(/^\//, "")
      : [
          page || DC?.page?.uriParams.page,
          param1 || DC?.page?.uriParams.param1,
          param2 || DC?.page?.uriParams.param2,
          param3 || DC?.page?.uriParams.param3,
          section || DC?.page?.section,
          view || DC?.page?.view,
          tab === undefined ? DC?.page?.tab : tab,
        ]
          .filter((p) => p !== undefined && p !== "?")
          .join("/");
    navigate(`/${url}`, { state });
  };

  window.goto = goto;
  window.refreshPage = () => {
    goto({});
  };

  return [params, JSON.stringify(newpars)];
}

export function useInPageRouter2(pageName: any, DC: any) {
  if (pageName === undefined) return [];

  const navigate = useNavigate();
  const location = useLocation();
  const params = useParams();
  const match = matchPath({ path: location.pathname });

  const newpars = Object.assign({ page: pageName }, params);
  if (JSON.stringify(newpars) !== JSON.stringify($data.uriParamsReact)) {
    // reset data context
    // DC?.page?.reset.membersActivityMonitorPage();
  }
  $data.uriParamsReact = newpars;

  router.goto = (
    { page, param1, param2, param3, section, view, tab, url },
    state,
  ) => {
    if (tab && !view) view = "no";

    url = url
      ? url.replace(/^\//, "")
      : [
          page || DC?.page?.uriParams.page,
          param1 || DC?.page?.uriParams.param1,
          param2 || DC?.page?.uriParams.param2,
          param3 || DC?.page?.uriParams.param3,
          section || DC?.page?.section,
          view || DC?.page?.view,
          tab === undefined ? DC?.page?.tab : tab,
        ]
          .filter((p) => p !== undefined && p !== "?")
          .join("/");
    navigate(`/${url}`, { state });
  };

  window.goto = router.goto;
  window.refreshPage = () => {
    router.goto({});
  };

  return [match, JSON.stringify(newpars)];
}

export function useInPageRouter1(pageName: any, DC: any) {
  if (pageName == undefined) return [];

  let match = useRouteMatch();

  const newpars = Object.assign({ page: pageName }, match.params);
  if (JSON.stringify(newpars) !== JSON.stringify($data.uriParamsReact)) {
    // reset data context
    // DC?.page?.reset.membersActivityMonitorPage()
  }
  $data.uriParamsReact = newpars;

  const navigate = useNavigate();
  router.goto = (
    { page, param1, param2, param3, section, view, tab, url },
    state,
  ) => {
    if (tab && !view) view = "no";

    url = url
      ? url.replace(/^\//, "")
      : [
          page || DC?.page?.uriParams.page,
          param1 || DC?.page?.uriParams.param1,
          param2 || DC?.page?.uriParams.param2,
          param3 || DC?.page?.uriParams.param3,
          section || DC?.page?.section,
          view || DC?.page?.view,
          tab == undefined ? DC?.page?.tab : tab,
        ]
          .filter((p) => p != undefined && p != "?")
          .join("/");
    navigate(`/${url}`, { state });
  };
  window.goto = router.goto;
  window.refreshPage = () => {
    router.goto({});
  };

  return [match, JSON.stringify(newpars)];
}
