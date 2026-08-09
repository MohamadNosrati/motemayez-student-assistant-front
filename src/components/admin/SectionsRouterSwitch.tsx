import { Route, Routes, useParams } from "react-router-dom";

export const SectionsRouterSwitch = (props: any) => {
  const { appFeatures, pageFeatures } = props || {};
  const { sections } = pageFeatures;
  const defaultSection = sections.find((s: any) => s.default) || sections[0];

  const { path } = useParams();
  const params = useParams();

  const getRoute = (sectionFeatures: any, isRoot?: boolean) => {
    if (!sectionFeatures) return null;
    const extras = sectionFeatures.extras || {};
    const [Nav, Main] = [
      pageFeatures.components.nav,
      sectionFeatures.components.main,
    ];
    const newProps = {
      ...props,
      sectionFeatures,
      extras,
    };

    const sectionPath = isRoot
      ? "/"
      : `${sectionFeatures.name}${sectionFeatures.params || "/:view?/:tab?"}`;

    return (
      <Route
        key={sectionFeatures.name}
        path={sectionPath}
        element={
          <>
            {Nav && <Nav {...newProps} />}
            <Main {...newProps} />
          </>
        }
      />
    );
  };

  return (
    <Routes>
      {sections.filter((s: any) => s.name).map((s: any) => getRoute(s))}
      {getRoute(defaultSection, true)}
    </Routes>
  );
};

// export const SectionsRouterSwitch1 = (props) => {
//   const { match, appFeatures, pageFeatures } = props || {};
//   const [sections, defaultSection] = [
//     pageFeatures.sections,
//     pageFeatures.sections.find((s) => s.default) || pageFeatures.sections[0],
//   ];

//   const getRoute = (sectionFeatures, isroot) => {
//     if (!sectionFeatures) return "";
//     const extras = sectionFeatures.extras || {};
//     const [Nav, Main] = [
//       pageFeatures.components.nav,
//       sectionFeatures.components.main,
//     ];
//     const newProps = {
//       ...(props || {}),
//       sectionFeatures,
//       extras,
//     };

//     return (
//       <Route
//         key={sectionFeatures.name}
//         path={
//           isroot
//             ? match.path
//             : `${match.path}/${sectionFeatures.name}${sectionFeatures.params || "/:view?/:tab?"}`
//         }
//       >
//         {Nav && <Nav {...newProps} />}
//         <Main {...newProps} />
//       </Route>
//     );
//   };

//   return (
//     <Switch>
//       {sections.filter((s) => s.name).map((s) => getRoute(s))}
//       {getRoute(defaultSection, true)}
//     </Switch>
//   );
// };
