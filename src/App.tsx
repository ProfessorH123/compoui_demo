import React from "react";
import { Tabs } from "compoui";
import { Tab } from "compoui";
import AllModalsAndButtonsExample from "./Examples/AllModalsAndButtonsExample";
import AuthFormExamples from "./Examples/AuthFormExamples";
import CardsExample from "./Examples/CardsExample";
import AllVariantsDemo from "./Examples/AllVariantsDemo";
import TableExample from "./Examples/TableExample";
import { Layout } from "compoui";
import { Home, Settings, User } from "lucide-react";

const App: React.FC = () => {
  const tabs: Tab[] = [
    {
      label: "Modals & Buttons",
      value: "modals",
      content: (
        <AllModalsAndButtonsExample />
      ),
    },
    {
      label: "Auth Forms",
      value: "auth",
      content: (
        <AuthFormExamples />
      ),
    },
    {
      label:"Cards",
      value:"card",
      content:(
        <CardsExample/>
      )
    },
    {
      label:"Components",
      value:"components",
      content:(
        <AllVariantsDemo/>
      )
    },
    {
      label:"Table",
      value:"table",
      content:(
        <TableExample/>
      )
    },
  ];

  return (
    <Layout
      sections={[
      { title: "Home", path: "/", icon: <Home/> },
      { title: "Profile", icon: <User/>,onClick() {
        alert('Profile clicked')
      }, },
      { title: "Settings", path: "/settings", icon: <Settings/> },
      ]}
      isIconsVisible={false}
      layoutColor="bg-gray-50"
      searchTitle="Search Components"
      onSearchChange={(query) => {
      console.log("Search:", query);
      }}
    >
    <div className="p-6 bg-gray-50 min-h-screen">
      <h1 className="text-3xl font-bold mb-6 text-center">
        Compo UI
      </h1>
      <Tabs tabs={tabs} />
    </div>
    </Layout>
  );
};

export default App;


