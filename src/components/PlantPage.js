import React from "react";
import NewPlantForm from "./NewPlantForm";
import PlantList from "./PlantList";
import Search from "./Search";

function PlantPage({ plants, addPlant, updatePlant, deletePlant, searchTerm, setSearchTerm }) {
  return (
    <main>
      <NewPlantForm addPlant={addPlant} />
      <Search searchTerm={searchTerm} setSearchTerm={setSearchTerm} />
      <PlantList plants={plants} updatePlant={updatePlant} deletePlant={deletePlant} />
    </main>
  );
}

export default PlantPage;
