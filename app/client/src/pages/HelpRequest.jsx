/*
import { useState } from "react";
import { Button } from "../components/Button/Button";
import { Input } from "../components/Input/Input";
import { Headings } from "../components/Headings/Headings";
import { Text } from "../components/Text/Text";
import floridaCities from "../data/cities/florida-cities.json";

export const HelpRequest = () => {
  const [city, setCity] = useState("");
  const [isAdult, setIsAdult] = useState(true);
  const [age, setAge] = useState("");
  const [sex, setSex] = useState("M");
  const [results, setResults] = useState([]);
  const [mlResult, setMlResult] = useState(null);
  const [loading, setLoading] = useState(false);
  const [step, setStep] = useState(1);

  const handleSearch = async () => {
    if (!city) return;
    setLoading(true);
    console.log("Sending to backend:", { city, isAdult });
    try {
      const response = await fetch("/api/search", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ city, isAdult }),
      });
      const data = await response.json();
      setResults(data.results || []);
      setStep(2);
    } catch (error) {
      console.error("Error fetching data:", error);
      alert("Error fetching contact information.");
    } finally {
      setLoading(false);
    }
  };

  const handlePredict = async () => {
    if (!age || !sex || !city) return;
    setLoading(true);
    console.log("Sending to backend:", { age, sex, location: city });
    try {
      const response = await fetch("/api/predict", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ age, sex, location: city }),
      });
      const data = await response.json();
      setMlResult(data);
      setStep(3);
    } catch (error) {
      console.error("Error fetching prediction:", error);
      alert("Error running prediction model.");
    } finally {
      setLoading(false);
    }
  };

  const autocompleteCities = (input) => {
    if (!input) return [];
    const reg = new RegExp("^" + input.toLowerCase() + ".+");
    return floridaCities
      .map((entry) => entry.city)
      .filter((city) => city.toLowerCase().match(reg))
      .slice(0, 5);
  };

  return (
    <div className="flex flex-col items-center bg-off-white min-h-screen p-10">
      <Headings heading="h2" title="Help Request" />
      <Text type="body-md" color="regular" className="mb-4">
        Enter the location and details of the arrested person.
      </Text>

      {step === 1 && (
        <div className="flex flex-col gap-4 w-full max-w-md">
          <Input
            type="text"
            size="md"
            label="City or County"
            text="Enter a Florida city"
            data={floridaCities.map((entry) => entry.city)}
            onBlurHandler={(e) => setCity(e.target.value)}
            onKeyupHandler={autocompleteCities}
          />
          <div className="flex gap-4 items-center">
            <label>Is the person over 18?</label>
            <select
              className="border p-2 rounded"
              value={isAdult ? "yes" : "no"}
              onChange={(e) => setIsAdult(e.target.value === "yes")}
            >
              <option value="yes">Yes</option>
              <option value="no">No</option>
            </select>
          </div>
          <Button
            variant="primary"
            size="lg"
            disabled={!city}
            onClick={handleSearch}
          >
            {loading ? "Searching..." : "Find Contact Information"}
          </Button>
        </div>
      )}

      {step === 2 && (
        <div className="mt-6 w-full max-w-xl text-left">
          <h3 className="text-xl font-bold mb-3">Contact Information</h3>
          {results.length > 0 ? (
            <ul className="list-disc pl-5">
              {results.map((r, i) => (
                <li key={i}>
                  <strong>{r.name || "Unknown Facility"}</strong>
                  <br />
                  {r.address && <span>{r.address}</span>}
                  <br />
                  {r.phone && <span>📞 {r.phone}</span>}
                  <br />
                  {r.website && (
                    <a
                      href={r.website}
                      target="_blank"
                      rel="noreferrer"
                      className="text-blue-500 underline"
                    >
                      Website
                    </a>
                  )}
                </li>
              ))}
            </ul>
          ) : (
            <p>No results found.</p>
          )}

          <div className="mt-8">
            <h4 className="font-semibold mb-2">
              Do you want to expand the search using the prediction model?
            </h4>
            <div className="flex flex-col gap-2">
              <input
                type="number"
                placeholder="Enter age"
                value={age}
                onChange={(e) => setAge(e.target.value)}
                className="border p-2 rounded"
              />
              <select
                value={sex}
                onChange={(e) => setSex(e.target.value)}
                className="border p-2 rounded"
              >
                <option value="M">Male</option>
                <option value="F">Female</option>
              </select>
              <Button variant="secondary" size="lg" onClick={handlePredict}>
                {loading ? "Predicting..." : "Run Prediction Model"}
              </Button>
            </div>
          </div>
        </div>
      )}

      {step === 3 && mlResult && (
        <div className="mt-8 w-full max-w-xl text-left">
          <h3 className="text-xl font-bold mb-3">
            Predicted Crime: {mlResult.predicted}
          </h3>
          <ul className="list-disc pl-5">
            {Object.entries(mlResult.probabilities).map(([crime, prob]) => (
              <li key={crime}>
                {crime}: {prob}%
              </li>
            ))}
          </ul>
          <Button className="mt-4" onClick={() => setStep(1)}>
            New Search
          </Button>
        </div>
      )}
    </div>
  );
};
*/

import React, { useState } from "react";
import { Loader2, AlertTriangle, CheckCircle, Search, Zap, MapPin, Scale, User, Calendar, Map, Globe } from "lucide-react";

// Simulated static data (replace of contact_data.csv and juvenile_jails.csv)
const FACILITY_DATA = {
    'Alachua': {
        Jail: {
            facility_name: "Alachua County Detention Center",
            facility_type: "County Jail",
            address: "3333 NE 39th Ave",
            city: "Gainesville",
            zip_code: "32609",
            phone: "352-491-4444",
            website: "https://www.alachuasheriff.org/jail/"
        },
        Juvenile: {
            facility_name: "Alachua County Juvenile Detention",
            facility_type: "Juvenile Detention Center",
            address: "3400 NW 16th Blvd",
            city: "Gainesville",
            zip_code: "32605",
            phone: "352-333-2222",
            website: "https://www.djj.state.fl.us/alachua-detention-center"
        },
        PublicDefender: {
            facility_name: "Public Defender's Office - 8th Circuit (Alachua)",
            facility_type: "Public Defender’s Office",
            address: "300 SE 2nd Ave, Suite 300",
            city: "Gainesville",
            zip_code: "32601",
            phone: "352-955-2323",
            website: "https://www.publicdefender.alachua.fl.us/"
        },
        Clerk: {
            facility_name: "Alachua County Clerk of Court",
            facility_type: "Clerk's Office",
            address: "201 E University Ave",
            city: "Gainesville",
            zip_code: "32601",
            phone: "352-374-3636",
            website: "https://www.alachuaclerk.org/"
        },
    },
    'Miami-Dade': {
        Jail: {
            facility_name: "Miami-Dade County Pre-Trial Detention Center",
            facility_type: "County Jail",
            address: "1321 NW 13th St",
            city: "Miami",
            zip_code: "33125",
            phone: "305-547-8444",
            website: "https://www.miamidade.gov/corrections/"
        },
        Juvenile: {
            facility_name: "Miami-Dade Juvenile Services Center",
            facility_type: "Juvenile Detention Center",
            address: "3300 NW 27th Ave",
            city: "Miami",
            zip_code: "33142",
            phone: "786-257-2200",
            website: "https://www.djj.state.fl.us/miami-dade-detention-center"
        },
        PublicDefender: {
            facility_name: "Public Defender's Office - 11th Circuit (Miami-Dade)",
            facility_type: "Public Defender’s Office",
            address: "1350 NW 12th Ave, Suite 4000",
            city: "Miami",
            zip_code: "33136",
            phone: "305-545-3800",
            website: "https://www.pdmiamidade.com/"
        },
        Clerk: {
            facility_name: "Miami-Dade Clerk of Courts",
            facility_type: "Clerk's Office",
            address: "73 W Flagler St, Room 242",
            city: "Miami",
            zip_code: "33130",
            phone: "305-275-1155",
            website: "https://www.miamidadeclerk.gov/"
        },
    },
    'Washington': {
         Jail: {
            facility_name: "Washington County Jail (Chipley)",
            facility_type: "County Jail",
            address: "1293 Jackson Ave",
            city: "Chipley",
            zip_code: "32428",
            phone: "850-638-6010",
            website: "https://www.wcso.org/"
        },
        Juvenile: {
            facility_name: "District 14 Juvenile Detention",
            facility_type: "Juvenile Detention Center",
            address: "4771 Hwy 90",
            city: "Marianna",
            zip_code: "32446",
            phone: "850-482-9500",
            website: "https://www.djj.state.fl.us/district-14-detention-center"
        },
        PublicDefender: {
            facility_name: "Public Defender's Office - 14th Circuit",
            facility_type: "Public Defender’s Office",
            address: "1410 Main St",
            city: "Chipley",
            zip_code: "32428",
            phone: "850-638-4010",
            website: "https://www.14thcircuitpublicdefender.com/"
        },
        Clerk: {
            facility_name: "Washington County Clerk of Court",
            facility_type: "Clerk's Office",
            address: "1293 Jackson Ave, Room 101",
            city: "Chipley",
            zip_code: "32428",
            phone: "850-638-6284",
            website: "https://www.washingtonclerk.com/"
        },
    }
};


// Styling Constants
const primaryColor = "bg-[#514d7a] hover:bg-[#69668D]";
const secondaryColor = "bg-slate-200 hover:bg-slate-300 text-slate-800";
const dangerColor = "bg-red-500 hover:bg-red-600";
const cardClass = "bg-white p-6 md:p-8 rounded-xl shadow-2xl border border-slate-100 transition-all duration-300";
const inputClass = "w-full p-3 border border-slate-300 rounded-lg focus:ring-sky-500 focus:border-sky-500 transition duration-150 text-slate-700 placeholder-slate-400";
const controlButtonClass = "py-3 px-4 rounded-lg font-semibold transition duration-300 shadow-md flex items-center justify-center space-x-2";
const containerClass = "p-4 md:p-10 max-w-5xl mx-auto min-h-screen bg-slate-50";

// Utility Components
const LoadingSpinner = () => (
    <div className="flex flex-col items-center justify-center space-y-3 p-8">
        <Loader2 className="h-8 w-8 animate-spin text-sky-700" />
        <p className="text-sm font-medium text-sky-700">Processing request...</p>
    </div>
);

const ErrorMessage = ({ message, onRetry }) => (
    <div className={`${cardClass} text-center`}>
        <AlertTriangle className="h-10 w-10 text-red-500 mx-auto mb-4" />
        <h3 className="text-lg font-semibold text-red-700 mb-2">Error</h3>
        <p className="text-slate-600 mb-6">{message}</p>
        {onRetry && (
            <button
                onClick={onRetry}
                className={`${controlButtonClass} ${primaryColor} text-white mx-auto`}
            >
                Try Again
            </button>
        )}
    </div>
);

// --- Main Component ---
const HelpRequest = () => {
    const [step, setStep] = useState(1);
    const [formData, setFormData] = useState({
        stateInput: 'Florida',
        locationInput: '',
        isAdult: null, // boolean, true for adult (yes/y), false for minor (no/n)
        gender: null, // 'M' or 'F'
        facilityChoice: null, // 1, 2, 3, or 4
        ageExact: '',
    });
    const [resolvedLocation, setResolvedLocation] = useState(null); // Used for Step 3 confirmation
    const [results, setResults] = useState(null);
    const [mlResults, setMlResults] = useState(null);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);

    const handleInputChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
    };

    // API Calls (Mock)

    // Search Location
    const handleLocationSearch = async (e) => {
        e.preventDefault();
        setLoading(true);
        setError(null);

        const location = formData.locationInput.trim();
        if (!location) {
            setError("Location cannot be empty.");
            setLoading(false);
            return;
        }

        // Simulate API latency
        await new Promise(resolve => setTimeout(resolve, 800));

        const locationLower = location.toLowerCase();
        let data;

        // Mock for fuzzy matching
        if (locationLower.includes('gaine') || locationLower.includes('alach')) {
             // Mock close match
            const city = 'Gainesville';
            const county = 'Alachua';

            data = {
                ok: true,
                resolved_location: {
                    city: city,
                    county: county,
                    original_input: location,
                },
                // Confirmation unless exact match
                needs_confirmation: !(locationLower === 'gainesville' || locationLower === 'alachua' || locationLower === 'alachua county'),
            };
        } else if (locationLower.includes('miami') || locationLower.includes('dade')) {
            // Confirmation
            data = {
                ok: true,
                resolved_location: {
                    city: 'Miami',
                    county: 'Miami-Dade',
                    original_input: location,
                },
                needs_confirmation: true,
            };
        } else if (locationLower.includes('vernon') || locationLower.includes('wash')) {
             // Mock exact or close match
             data = {
                ok: true,
                resolved_location: {
                    city: 'Vernon',
                    county: 'Washington',
                    original_input: location,
                },
                needs_confirmation: false,
            };
        } else {
             // Mock search failure
             data = { ok: false, message: "Location not found. Please try again. (Try 'gaines', 'alach', 'vernon' or 'miami' to test functionality)." };
        }

        // Data flow
        if (data.ok && data.resolved_location) {
            setResolvedLocation(data.resolved_location);

            if (data.needs_confirmation) {
                setStep(3); // Go to Step 3: Confirmation
            } else {
                setStep(4); // Exact match found
            }
        } else if (data.message) {
            setError(data.message);
        } else {
            setError("Location not found. Please try again.");
        }

        setLoading(false);
    };

    // Facility Lookup
    const handleFacilitySearch = async (choice) => {
        setLoading(true);
        setError(null);
        setFormData(prev => ({ ...prev, facilityChoice: choice }));

        // Mock API latency
        await new Promise(resolve => setTimeout(resolve, 800));

        const countyName = resolvedLocation.county;
        const isMinor = !formData.isAdult;
        const countyData = FACILITY_DATA[countyName];
        let mockResults = [];

        if (!countyData) {
            setResults([]);
            setLoading(false);
            setStep(10);
            return;
        }

        // 1. Jail/Detention
        const detentionContact = isMinor ? countyData.Juvenile : countyData.Jail;

        // 2. Public Defender
        const pdContact = countyData.PublicDefender;

        // 3. Clerk contact
        const clerkContact = countyData.Clerk;

        // Everything
        if (choice === 4) {
            mockResults = [
                detentionContact,
                pdContact,
                clerkContact,
            ];
        } else if (choice === 1) {
            // Jail / Juvenile Detention
            mockResults = [detentionContact];
        } else if (choice === 2) {
            // Public Defender
            mockResults = [pdContact];
        } else if (choice === 3) {
            // Clerk's Office
            mockResults = [clerkContact];
        }


        setResults(mockResults);
        setStep(10);
        setLoading(false);
    };


    // ML Prediction
    const handleMlPrediction = async (e) => {
        e.preventDefault();
        setLoading(true);
        setError(null);

        const age = parseInt(formData.ageExact, 10);
        if (isNaN(age) || age <= 0) {
            setError("Please enter a valid number.");
            setLoading(false);
            return;
        }

        const location = resolvedLocation.county || resolvedLocation.city;

        // Mock API latency
        await new Promise(resolve => setTimeout(resolve, 800));

        let predictedCrime = "Assault";

        // Mock ML prediction
        if (location.toLowerCase().includes('alachua')) {
             predictedCrime = "Public Intoxication";
        } else if (location.toLowerCase().includes('miami')) {
             predictedCrime = "Traffic Misdemeanor";
        } else if (age < 18) {
            predictedCrime = "Truancy/Runaway";
        } else if (formData.gender === 'M' && age > 30) {
            predictedCrime = "Drug Possession";
        } else if (formData.gender === 'F' && age > 25) {
             predictedCrime = "Fraud/Petit Theft";
        }

        const baseProb = 45 + Math.floor(Math.random() * 10);
        const remaining = 100 - baseProb;
        const otherProb1 = Math.floor(remaining * 0.4) + Math.floor(Math.random() * 5);
        const otherProb2 = Math.floor(remaining * 0.3) + Math.floor(Math.random() * 5);
        const otherProb3 = 100 - baseProb - otherProb1 - otherProb2;


        const mockProbabilities = {
            [predictedCrime]: baseProb.toFixed(0),
            "Battery": otherProb1.toFixed(0),
            "Disorderly Conduct": otherProb2.toFixed(0),
            "Other": otherProb3.toFixed(0),
        };


        setMlResults({
            predicted_crime: predictedCrime,
            probabilities: mockProbabilities,
        });

        setLoading(false);
    };


    // Render Functions
    const renderResults = () => (
        <div className="space-y-6">
            <h2 className="text-2xl font-bold text-sky-700 flex items-center space-x-2 border-b pb-2">
                <Search className="h-6 w-6" />
                <span>Facility Search Results</span>
            </h2>

            {/* Facility Search Results */}
            {results && results.length > 0 ? (
                <div className="space-y-4">
                    <h3 className="text-xl font-semibold text-slate-800">Matching Facilities:</h3>
                    <div className="grid md:grid-cols-2 gap-4">
                        {results.map((facility, index) => (
                            <div key={index} className="bg-slate-50 p-4 rounded-xl border border-slate-200 shadow-inner">
                                <p className="font-bold text-sky-700">{facility.facility_name || facility.detention_center || "Unknown Facility"}</p>
                                <p className="text-sm text-slate-600">{facility.facility_type || 'Unknown'}</p>
                                <p className="text-sm text-slate-600 mt-1 flex items-center space-x-1">
                                    <MapPin className="h-4 w-4 text-slate-500" />
                                    <span>{facility.address}, {facility.city}, FL {facility.zip_code}</span>
                                </p>
                                <p className="text-base font-extrabold text-sky-900 mt-1">Phone: {facility.phone || facility.phone_number || 'No phone'}</p>
                                <p className="text-xs text-slate-500 mt-1 flex items-center space-x-1">
                                    <Globe className="h-3 w-3 text-slate-500" />
                                    <a
                                        href={facility.website || facility.webpage || '#'}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="hover:underline"
                                    >
                                        {facility.website || facility.webpage || 'N/A'}
                                    </a>
                                </p>
                            </div>
                        ))}
                    </div>
                </div>
            ) : (
                <div className="p-4 bg-yellow-100 text-yellow-800 rounded-lg">No matching facilities found.</div>
            )}

            {/* ML Expand Question */}
            {results && !mlResults && (
                <div className="pt-6 border-t border-slate-200">
                    <h3 className="text-xl font-semibold text-slate-800 flex items-center space-x-2 mb-4">
                        <Zap className="h-5 w-5 text-sky-700" />
                        <span>Do you want to expand the search? (yes/no):</span>
                    </h3>
                    <p className="text-slate-600 mb-4">Expanding the search provides a machine learning prediction of the most probable crime based on age, gender, and location. (Requires one extra step).</p>
                    <div className="grid grid-cols-2 gap-4">
                        <button
                            onClick={() => setStep(9)}
                            className={`${controlButtonClass} ${primaryColor} text-white`}
                        >
                            Yes
                        </button>
                        <button
                            onClick={() => {
                                setMlResults({ predicted_crime: "Search finished." });
                            }}
                            className={`${controlButtonClass} ${secondaryColor} text-slate-800`}
                        >
                            No
                        </button>
                    </div>
                </div>
            )}


            {/* ML Prediction Results */}
            {mlResults && mlResults.predicted_crime !== "Search finished." && (
                <div className="pt-6 border-t border-slate-200">
                    <h3 className="text-2xl font-bold text-sky-700 flex items-center space-x-2 mb-4">
                        <Zap className="h-6 w-6" />
                        <span>Crime Prediction (Expanded Search)</span>
                    </h3>
                    <div className="bg-green-50 p-5 rounded-xl border border-green-200">
                        <p className="text-lg font-semibold text-green-800 mb-2">Most probable crime:</p>
                        <p className="text-2xl font-extrabold text-green-900">{mlResults.predicted_crime}</p>
                    </div>

                    <div className="mt-4 space-y-2">
                        <p className="font-semibold text-slate-700">Probabilities sorted by percentage:</p>
                        {Object.entries(mlResults.probabilities).map(([crime, prob]) => (
                            <div key={crime} className="flex justify-between items-center text-sm text-slate-600">
                                <span>{crime}:</span>
                                <span className="font-mono font-bold text-sky-800">{prob}%</span>
                                <div className="w-1/2 bg-slate-200 h-2 rounded-full overflow-hidden">
                                    <div className={`h-full ${primaryColor.replace('hover:bg-sky-800', '')}`} style={{ width: `${prob}%` }}></div>
                                </div>
                            </div>
                        ))}
                    </div>
                    <p className="mt-6 text-sm text-slate-500">Note: This is a machine learning prediction. It is illustrative and does not constitute legal advice.</p>
                </div>
            )}

            {/* End */}
            {mlResults && mlResults.predicted_crime === "Search finished." && (
                <p className="mt-6 text-xl font-medium text-slate-700">Search finished.</p>
            )}
        </div>
    );


    // Render
    const renderFormStep = () => {
        switch (step) {
            // State Input
            case 1:
                return (
                    <div className="space-y-6">
                        <h2 className="text-2xl font-semibold text-slate-800 flex items-center space-x-2">
                            <MapPin className="h-6 w-6 text-sky-700" />
                            <span>Welcome to the Florida Facility Lookup Tool!</span>
                        </h2>
                        <p className="text-sm text-slate-500">(Type 'exit' anytime to quit)</p>
                        <form onSubmit={(e) => {
                            e.preventDefault();
                            const input = formData.stateInput.trim().toLowerCase();
                            if (input === 'fl' || input === 'florida') {
                                setStep(2);
                            } else {
                                setError("Sorry, this tool currently supports only Florida.");
                            }
                        }} className="space-y-4">
                            <label className="block text-slate-600">Which state do you live in? (Use 'FL' or 'Florida'):</label>
                            <input
                                type="text"
                                name="stateInput"
                                value={formData.stateInput}
                                onChange={handleInputChange}
                                className={inputClass}
                                placeholder="Example: Florida or FL"
                                required
                            />
                            <button type="submit" className={`${controlButtonClass} w-full ${primaryColor} text-white`}>
                                Continue
                            </button>
                        </form>
                    </div>
                );

            // Location Input (City/County)
            case 2:
                return (
                    <div className="space-y-6">
                        <h2 className="text-xl font-semibold text-slate-800 flex items-center space-x-2">
                            <Map className="h-5 w-5 text-sky-700" />
                            <span>In which City or County did the arrest take place?</span>
                        </h2>
                        <form onSubmit={handleLocationSearch} className="space-y-4">
                            <input
                                type="text"
                                name="locationInput"
                                value={formData.locationInput}
                                onChange={handleInputChange}
                                className={inputClass}
                                placeholder="Enter City or County (Try 'gaines', 'alach', 'vernon' or 'miami')"
                                required
                            />
                            <div className="flex justify-between space-x-4">
                                <button type="button" onClick={() => setStep(1)} className={`${controlButtonClass} ${secondaryColor}`}>
                                    Back
                                </button>
                                <button type="submit" className={`${controlButtonClass} ${primaryColor} text-white`}>
                                    Search Location
                                </button>
                            </div>
                        </form>
                    </div>
                );

            // Location Confirmation
            case 3: {
                const { county } = resolvedLocation || {};

                return (
                    <div className="space-y-6">
                        <h2 className="text-xl font-semibold text-slate-800 flex items-center space-x-2">
                            <AlertTriangle className="h-5 w-5 text-yellow-600" />
                            <span>Location Confirmation</span>
                        </h2>
                        <p className="text-slate-600">Did you mean <span className="font-bold text-sky-700">'{county}' county? (yes/no):</span></p>
                        <div className="flex justify-between space-x-4">
                            <button
                                onClick={() => setStep(2)}
                                className={`${controlButtonClass} ${secondaryColor}`}
                            >
                                No, try again
                            </button>
                            <button
                                onClick={() => setStep(4)}
                                className={`${controlButtonClass} ${primaryColor} text-white`}
                            >
                                Yes, confirm
                            </button>
                        </div>
                        <button onClick={() => setStep(2)} className={`text-sm text-slate-500 hover:text-sky-700 transition duration-150`}>
                            ← Back
                        </button>
                    </div>
                );
            }

            //  Adult?
            case 4:
                return (
                    <div className="space-y-6">
                        <h2 className="text-xl font-semibold text-slate-800 flex items-center space-x-2">
                            <Calendar className="h-5 w-5 text-sky-700" />
                            <span>Is the person arrested older than 18? (yes/no):</span>
                        </h2>
                        <div className="grid grid-cols-2 gap-4">
                            <button
                                onClick={() => { setFormData(prev => ({ ...prev, isAdult: true })); setStep(5); }}
                                className={`${controlButtonClass} ${formData.isAdult === true ? primaryColor : secondaryColor} ${formData.isAdult === true ? 'text-white' : 'text-slate-800'}`}
                            >
                                Yes (Adult)
                            </button>
                            <button
                                onClick={() => { setFormData(prev => ({ ...prev, isAdult: false })); setStep(5); }}
                                className={`${controlButtonClass} ${formData.isAdult === false ? primaryColor : secondaryColor} ${formData.isAdult === false ? 'text-white' : 'text-slate-800'}`}
                            >
                                No (Minor)
                            </button>
                        </div>
                        <button onClick={() => setStep(resolvedLocation?.needs_confirmation ? 3 : 2)} className={`text-sm text-slate-500 hover:text-sky-700 transition duration-150`}>
                            ← Back
                        </button>
                    </div>
                );

            // Gender Input
            case 5:
                return (
                    <div className="space-y-6">
                        <h2 className="text-xl font-semibold text-slate-800 flex items-center space-x-2">
                            <User className="h-5 w-5 text-sky-700" />
                            <span>What is the person's gender? (1 for Male, 2 for Female):</span>
                        </h2>
                        <div className="grid grid-cols-2 gap-4">
                            <button
                                onClick={() => { setFormData(prev => ({ ...prev, gender: 'M' })); setStep(6); }}
                                className={`${controlButtonClass} ${formData.gender === 'M' ? primaryColor : secondaryColor} ${formData.gender === 'M' ? 'text-white' : 'text-slate-800'}`}
                            >
                                1. Male
                            </button>
                            <button
                                onClick={() => { setFormData(prev => ({ ...prev, gender: 'F' })); setStep(6); }}
                                className={`${controlButtonClass} ${formData.gender === 'F' ? primaryColor : secondaryColor} ${formData.gender === 'F' ? 'text-white' : 'text-slate-800'}`}
                            >
                                2. Female
                            </button>
                        </div>
                        <button onClick={() => setStep(4)} className={`text-sm text-slate-500 hover:text-sky-700 transition duration-150`}>
                            ← Back
                        </button>
                    </div>
                );

            // Confirmation Review
            case 6: {
                const city = resolvedLocation.city || 'N/A';
                const county = resolvedLocation.county || 'N/A';
                const ageStatus = formData.isAdult ? 'Adult' : 'Minor';
                const genderDisplay = formData.gender === 'M' ? 'Male' : (formData.gender === 'F' ? 'Female' : 'N/A');

                return (
                    <div className="space-y-6">
                        <h2 className="text-xl font-semibold text-slate-800 flex items-center space-x-2">
                            <CheckCircle className="h-5 w-5 text-sky-700" />
                            <span>Please confirm the details:</span>
                        </h2>
                        <div className="bg-slate-100 p-4 rounded-lg space-y-2">
                            <p className="font-mono text-sm">
                                Please confirm: City: {city}, County: {county}, Age: {ageStatus}, Gender: {genderDisplay}
                            </p>
                            <p className="font-semibold text-slate-700 mt-4">(yes/no):</p>
                        </div>

                        <div className="flex justify-between space-x-4">
                            <button
                                onClick={() => {
                                    setError("Let's try again.\n");
                                    setFormData({ stateInput: 'Florida', locationInput: '', isAdult: null, gender: null, facilityChoice: null, ageExact: '' });
                                    setResolvedLocation(null);
                                    setStep(2);
                                }}
                                className={`${controlButtonClass} ${dangerColor} text-white`}
                            >
                                No, try again
                            </button>
                            <button
                                onClick={() => setStep(7)}
                                className={`${controlButtonClass} ${primaryColor} text-white`}
                            >
                                Yes, continue
                            </button>
                        </div>
                        <button onClick={() => setStep(5)} className={`text-sm text-slate-500 hover:text-sky-700 transition duration-150`}>
                            ← Back
                        </button>
                    </div>
                );
            }

            // Facility Type Selection
            case 7: {
                const isMinor = !formData.isAdult;
                return (
                    <div className="space-y-6">
                        <h2 className="text-xl font-semibold text-slate-800 flex items-center space-x-2">
                            <Scale className="h-5 w-5 text-sky-700" />
                            <span>What type of facility information are you looking for?</span>
                        </h2>
                        <div className="grid grid-cols-1 gap-3">
                            <button
                                onClick={() => handleFacilitySearch(1)}
                                className={`${controlButtonClass} ${secondaryColor} text-slate-800 justify-start`}
                            >
                                1. {isMinor ? 'Juvenile Detention Center' : 'Jail or Prison'}
                            </button>
                            <button
                                onClick={() => handleFacilitySearch(2)}
                                className={`${controlButtonClass} ${secondaryColor} text-slate-800 justify-start`}
                            >
                                2. Public Defender’s Office
                            </button>
                            <button
                                onClick={() => handleFacilitySearch(3)}
                                className={`${controlButtonClass} ${secondaryColor} text-slate-800 justify-start`}
                            >
                                3. Clerk’s Office
                            </button>
                            <button
                                onClick={() => handleFacilitySearch(4)}
                                className={`${controlButtonClass} ${primaryColor} text-white justify-start`}
                            >
                                4. I’m not sure / Show everything
                            </button>
                        </div>
                        <p className="mt-4 text-sm text-slate-600">Enter a number (1-4):</p>
                        <button onClick={() => setStep(6)} className={`text-sm text-slate-500 hover:text-sky-700 transition duration-150`}>
                            ← Back
                        </button>
                    </div>
                );
            }

            // Age Input
            case 9:
                return (
                    <div className="space-y-6">
                        <h2 className="text-xl font-semibold text-slate-800 flex items-center space-x-2">
                            <Calendar className="h-5 w-5 text-sky-700" />
                            <span>How old is the person?</span>
                        </h2>
                        <form onSubmit={(e) => { handleMlPrediction(e); setStep(10); }} className="space-y-4">
                            <input
                                type="number"
                                name="ageExact"
                                value={formData.ageExact}
                                onChange={handleInputChange}
                                className={inputClass}
                                placeholder="Enter age (e.g., 35)"
                                required
                                min="0"
                            />
                            <div className="flex justify-between space-x-4">
                                <button type="button" onClick={() => setStep(10)} className={`${controlButtonClass} ${secondaryColor}`}>
                                    Back (to Contacts)
                                </button>
                                <button type="submit" className={`${controlButtonClass} ${primaryColor} text-white`}>
                                    Run Prediction
                                </button>
                            </div>
                        </form>
                    </div>
                );

            // Results Display
            case 10:
                return renderResults();

            default:
                return <ErrorMessage message="An unknown flow error occurred. Please restart." onRetry={() => setStep(1)} />;
        }
    };

    return (
        <div className={containerClass}>
            <div className={`${cardClass} transition-all duration-500`}>
                {loading && <LoadingSpinner />}
                {error && <div className="mb-4"><ErrorMessage message={error} onRetry={() => setError(null)} /></div>}

                {/* Main Content Render */}
                {!loading && !error && renderFormStep()}

                {/* Exit option */}
                {step < 10 && (
                    <div className="mt-8 pt-6 border-t border-slate-200">
                        <p className="text-sm text-slate-500">
                            Click 'Start Over' to quit. ("Goodbye!" will be printed in the console on a real exit.)
                        </p>
                        <button
                            onClick={() => {
                                console.log("Goodbye!");
                                setStep(1);
                                setError(null);
                                setResolvedLocation(null);
                                setResults(null);
                                setMlResults(null);
                                setFormData({ stateInput: 'Florida', locationInput: '', isAdult: null, gender: null, facilityChoice: null, ageExact: '' });
                            }}
                            className={`${controlButtonClass} ${dangerColor} text-white mt-2`}
                        >
                            Start Over
                        </button>
                    </div>
                )}
            </div>
        </div>
    );
};

export {HelpRequest};
