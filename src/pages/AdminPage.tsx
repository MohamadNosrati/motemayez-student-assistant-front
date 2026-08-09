import { useState } from "react";
import Sidebar from "../components/admin/Sidebar";
import Header from "../components/admin/Header";
import { SectionsRouterSwitch } from "../components/admin/SectionsRouterSwitch";
import { useInPageRouter } from "../lib/hooks/admin/routes/useInPageRouter";

export const AdminPage = ({ appFeatures, pageFeatures }: any) => {
    // TODO
//   const [match, baseParams] = useInPageRouter(pageFeatures.name, DC);
  // const [selectedBot, setSelectedBot] = useState({})

  // const [balance, setBalance] = useState(0)
  // const [planMessage, setPlanMessge] = useState(0)
  // const [planTitle, setPlanTitle] = useState("")
  // const [loading, setLoading] = useState(true)

  // const fetchData = async () => {
  //   try {
  //     setLoading(true);
  //     const response = await subscriptionAPI.getUserBalance();
  //     setBalance(response?.data?.Result?.balance || 0);
  //     setPlanMessge(response?.data?.Result?.plan.num_of_message || 100);
  //     setPlanTitle(response?.data?.Result.title)

  //   } catch (err) { } finally { setLoading(false); }
  // };

  // useEffect(() => { fetchData() }, []);

  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [theme, setTheme] = useState("light");
  // const colors = DC.app.getValue("colors")
  const colors = {
    text: {
      10: "#F9F9F9",
      20: "#EDEDED",
      30: "#C4C4C4",
      40: "#ACACAC",
      50: "#939393",
      60: "#7B7B7B",
      70: "#626262",
      80: "#494949",
      90: "#313131",
      100: "#181818",
    },
    primary: {
      green: "#457967",
      greenHover: "#5CA18A",
      blue: "#0B3866",
      blueHover: "#2A647B",
    },
  };
  const toggleSidebar = () => setIsSidebarOpen(!isSidebarOpen);
  const toggleTheme = () => {
    const newTheme = theme === "light" ? "dark" : "light";
    setTheme(newTheme);
    document.documentElement.classList.toggle("dark", newTheme === "dark");
    localStorage.setItem("theme", newTheme);
  };

  return (
    <>
      <div className={`flex min-h-screen font-vazir bg-gray-50`} dir="rtl">
        <Sidebar
          isOpen={isSidebarOpen}
          setIsOpen={setIsSidebarOpen}
          theme={"light"}
          colors={colors}
        />
        <div className="flex-1 flex flex-col h-screen overflow-hidden">
          <Header
            toggleSidebar={toggleSidebar}
            theme={"light"}
            toggleTheme={toggleTheme}
            colors={colors}
          />
          <main className="flex-1 overflow-y-auto p-4 lg:p-6">
            {/* <SectionsRouterSwitch {...{ match, appFeatures, pageFeatures }} /> */}
          </main>
        </div>
      </div>
    </>
  );
  // return (
  //   <PanelLayout {...{ match, appFeatures, pageFeatures, selectedBot, setSelectedBot, balance, planTitle, fetchData, loading, planMessage }} >
  //     <SectionsRouterSwitch {...{ match, appFeatures, pageFeatures, selectedBot, setSelectedBot }} />
  //   </PanelLayout>
  // );
};
