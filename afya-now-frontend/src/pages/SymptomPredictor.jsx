import { useState } from "react";

const SymptomPredictor = () => {
  const [symptoms, setSymptoms] = useState("");
  const [prediction, setPrediction] = useState(null);
  const [error, setError] = useState(null);
  const [activeModal, setActiveModal] = useState(null);

  const handlePredict = async () => {
    setError(null);
    setPrediction(null);

    const cleanedSymptoms = symptoms
      .split(/,\s*/)
      .map((symptom) => symptom.trim().toLowerCase())
      .filter((symptom) => symptom !== "");

    if (cleanedSymptoms.length === 0) {
      setError("Please enter at least one valid symptom.");
      return;
    }

    try {
      const response = await fetch("http://127.0.0.1:5001/api/predict", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ symptoms: cleanedSymptoms }),
      });

      const responseText = await response.text();
      let data;
      try {
        data = JSON.parse(responseText);
      } catch {
        setError("Invalid response from server.");
        return;
      }

      if (response.ok) {
        setPrediction({
          predicted_disease: data.predicted_disease || "Unknown",
          description: data.description || "No description available.",
          precautions: Array.isArray(data.precautions)
            ? data.precautions.flat().filter(item => item && !Number.isNaN(item))
            : [],
          medications: Array.isArray(data.medications)
            ? data.medications.flat().filter(item => item && !Number.isNaN(item))
            : [],
          diet: Array.isArray(data.diet)
            ? data.diet.flat().filter(item => item && !Number.isNaN(item))
            : [],
          workout: Array.isArray(data.workout)
            ? data.workout.flat().filter(item => item && !Number.isNaN(item))
            : [],
        });
      } else {
        setError(data.error || "Something went wrong.");
      }
    } catch (err) {
      setError("Failed to fetch prediction.");
    }
  };

  const closeModal = () => setActiveModal(null);

  const renderModal = (title, content) => (
    <div className="fixed inset-0 flex items-center justify-center bg-black bg-opacity-50 z-50">
      <div className="bg-white rounded-lg shadow-lg w-96">
        <div className="flex justify-between items-center bg-gray-900 text-white px-4 py-2 rounded-t-lg">
          <h3 className="text-lg font-semibold">{title}</h3>
          <button onClick={closeModal} className="text-white text-xl">&times;</button>
        </div>
        <div className="p-4 max-h-[300px] overflow-y-auto">
          {Array.isArray(content) ? (
            <ul className="list-disc ml-5 space-y-1">{content.map((item, index) => <li key={index}>{item}</li>)}</ul>
          ) : (
            <p>{content}</p>
          )}
        </div>
      </div>
    </div>
  );

  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gray-100 p-5">
      <h1 className="text-3xl font-bold text-teal-700 mb-4">Symptom Predictor</h1>
      <input
        type="text"
        className="p-2 border border-gray-300 rounded-lg w-96 mb-3"
        placeholder="Enter symptoms (e.g., fever, cough, headache)"
        value={symptoms}
        onChange={(e) => setSymptoms(e.target.value)}
      />
      <button
        onClick={handlePredict}
        className="bg-teal-600 text-white px-6 py-2 rounded-lg hover:bg-teal-700 mb-5"
      >
        Predict Disease
      </button>

      {error && <p className="text-red-500 mt-2">{error}</p>}

      {prediction && (
        <>
          <div className="flex flex-wrap justify-center gap-3">
            <button onClick={() => setActiveModal("disease")} className="bg-[#F39334] text-black px-4 py-2 rounded-md font-semibold">Disease</button>
            <button onClick={() => setActiveModal("description")} className="bg-[#268AF3] text-black px-4 py-2 rounded-md font-semibold">Description</button>
            <button onClick={() => setActiveModal("precautions")} className="bg-[#F371F9] text-black px-4 py-2 rounded-md font-semibold">Precautions</button>
            <button onClick={() => setActiveModal("medications")} className="bg-[#F8576F] text-black px-4 py-2 rounded-md font-semibold">Medications</button>
            <button onClick={() => setActiveModal("workout")} className="bg-[#99F741] text-black px-4 py-2 rounded-md font-semibold">Workouts</button>
            <button onClick={() => setActiveModal("diet")} className="bg-[#E5E23D] text-black px-4 py-2 rounded-md font-semibold">Diets</button>
          </div>

          {activeModal === "disease" && renderModal("Predicted Disease", prediction.predicted_disease)}
          {activeModal === "description" && renderModal("Description", prediction.description)}
          {activeModal === "precautions" && renderModal("Precautions", prediction.precautions)}
          {activeModal === "medications" && renderModal("Medications", prediction.medications)}
          {activeModal === "workout" && renderModal("Workout", prediction.workout)}
          {activeModal === "diet" && renderModal("Diet", prediction.diet)}
        </>
      )}
    </div>
  );
};

export default SymptomPredictor;



