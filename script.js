document.addEventListener("DOMContentLoaded", () => {

  const viewer = document.querySelector("spline-viewer");

  // When Spline is fully loaded
  viewer.addEventListener("load", () => {
    const spline = viewer.spline;

    // ✅ Change this to the exact object name in your scene
    const objectName = "Object";

    const obj = spline.findObjectByName(objectName);

    if (!obj) {
      console.warn("Object not found. Check the name in Spline.");
      return;
    }

    // ✅ On hover - rotate right
    viewer.addEventListener("pointerover", () => {
      obj.rotation.y = 0.3;
    });

    // ✅ On hover exit - reset rotation
    viewer.addEventListener("pointerout", () => {
      obj.rotation.y = 0;
    });
  });
});
