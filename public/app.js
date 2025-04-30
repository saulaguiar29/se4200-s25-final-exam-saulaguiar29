Vue.createApp({
  data: function () {
    return {
      name: "World!",
      newLocation: "",
      newLifeformCount: "",
      newLifeformHeight: "",
      newObjectLength: "",
      newObjectShape: "",
      sightings: [],
    };
  },

  methods: {
    addSighting: function () {
      if (
        !this.newLocation ||
        !this.newLifeformCount ||
        !this.newLifeformHeight ||
        !this.newObjectLength ||
        !this.newObjectShape
      ) {
        alert("Please fill in all fields.");
        return;
      }

      // Create new sighting object
      const newSighting = {
        location: this.newLocation,
        lifeformCount: this.newLifeformCount,
        lifeformHeight: this.newLifeformHeight,
        objectLength: this.newObjectLength,
        objectShape: this.newObjectShape,
      };

      // Send the sighting to the backend API
      fetch("http://localhost:8080/sightings", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(newSighting),
      })
        .then((response) => {
          if (response.ok) {
            // Add sighting to local list only after successful API call
            this.sightings.push(newSighting);

            // Reset input fields after adding sighting
            this.newLocation = "";
            this.newLifeformCount = "";
            this.newLifeformHeight = "";
            this.newObjectLength = "";
            this.newObjectShape = "";

            console.log("Sighting added to database successfully!");
          } else {
            alert("Failed to add sighting to database.");
            console.error("Failed to add sighting:", response.status);
          }
        })
        .catch((error) => {
          alert("Error connecting to the server.");
          console.error("API error:", error);
        });
    },

    loadSightingsfromAPI: function () {
      fetch("http://localhost:8080/sightings")
        .then((response) => response.json())
        .then((sightings) => {
          this.sightings = sightings;
        })
        .catch((error) => {
          console.error("Failed to load sightings:", error);
        });
    },
  },
  created: function () {
    console.log("Hello", this.name);
    this.loadSightingsfromAPI();
  },
}).mount("#app");
