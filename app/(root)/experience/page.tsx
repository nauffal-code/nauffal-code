import MaintenancePage from "@/components/MaintenancePage";

const ExperiencePage = () => {
  const isMaintenance = true; // Set this to true to display the maintenance page

  if (isMaintenance) {
    return <MaintenancePage />;
  }

  return <div>Experience Page</div>;
};

export default ExperiencePage;
