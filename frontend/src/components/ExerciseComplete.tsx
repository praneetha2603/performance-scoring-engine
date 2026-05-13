import { useState } from "react";
import axios from "axios";

const ExerciseComplete = () => {

    const [percentage, setPercentage] = useState<number>(50);

    const [activityType, setActivityType] =
        useState("CODING_EXERCISE");

    const [result, setResult] = useState<any>(null);

    const submitResults = async () => {

        try {

            const response = await axios.post(
                "http://localhost:5000/api/score/award",
                {
                    user_id: 1,
                    activity_type: activityType,
                    performance_percentage: percentage
                }
            );

            setResult(response.data);
        }
        catch (error) {
            console.log(error);
        }
    };

    return (

        <div
            style={{
                minHeight: "100vh",
                background:
                    "linear-gradient(135deg, #0f172a, #1e3a5f)",
                padding: "40px 20px",
                display: "flex",
                justifyContent: "center",
                alignItems: "center",
                fontFamily: "Arial"
            }}
        >

            <div
                style={{
                    backgroundColor: "white",
                    padding: "45px",
                    borderRadius: "24px",
                    width: "520px",
                    textAlign: "center",
                    boxShadow: "0 10px 30px rgba(0,0,0,0.25)"
                }}
            >

                <h1
                    style={{
                        marginBottom: "20px",
                        color: "#1e293b",
                        fontSize: "58px",
                        fontWeight: "700",
                        letterSpacing: "-2px"
                    }}
                >
                    Exercise Complete
                </h1>

                <h3
                    style={{
                        color: "#475569",
                        marginBottom: "12px"
                    }}
                >
                    Select Activity Type
                </h3>

                <select
                    value={activityType}
                    onChange={(e) =>
                        setActivityType(e.target.value)
                    }
                    style={{
                        padding: "12px",
                        width: "300px",
                        borderRadius: "12px",
                        border: "1px solid #d1d5db",
                        marginBottom: "25px",
                        fontSize: "15px",
                        outline: "none",
                        backgroundColor: "#f8fafc"
                    }}
                >
                    <option value="CODING_EXERCISE">
                        Coding Exercise
                    </option>

                    <option value="QUIZ">
                        Quiz
                    </option>

                    <option value="PROJECT_SUBMISSION">
                        Project Submission
                    </option>
                </select>

                <h3
                    style={{
                        color: "#334155",
                        marginBottom: "20px"
                    }}
                >
                    Performance Percentage: {percentage}%
                </h3>

                <input
                    type="range"
                    min="0"
                    max="100"
                    value={percentage}
                    onChange={(e) =>
                        setPercentage(Number(e.target.value))
                    }
                    style={{
                        width: "400px",
                        marginBottom: "30px"
                    }}
                />

                <br />

                <button
                    onClick={submitResults}
                    style={{
                        padding: "14px 32px",
                        background:
                            "linear-gradient(to right, #2563eb, #1d4ed8)",
                        color: "white",
                        border: "none",
                        borderRadius: "12px",
                        cursor: "pointer",
                        fontSize: "16px",
                        fontWeight: "600"
                    }}
                >
                    Submit Results
                </button>

                {
                    result && (
                        <div
                            style={{
                                backgroundColor: "#f8fafc",
                                padding: "28px",
                                borderRadius: "18px",
                                marginTop: "35px",
                                border: "1px solid #e2e8f0"
                            }}
                        >

                            <h2
                                style={{
                                    color: "#1e293b",
                                    marginBottom: "20px"
                                }}
                            >
                                Score Breakdown
                            </h2>

                            <p
                                style={{
                                    fontSize: "18px",
                                    color: "#334155",
                                    marginBottom: "10px"
                                }}
                            >
                                <strong>Base:</strong>
                                {" "}
                                {result.base} points
                            </p>

                            <p
                                style={{
                                    fontSize: "18px",
                                    color: "#334155",
                                    marginBottom: "10px"
                                }}
                            >
                                <strong>Bonus:</strong>
                                {" "}
                                {result.bonus} points
                            </p>

                            <p
                                style={{
                                    fontSize: "18px",
                                    color: "#334155",
                                    marginBottom: "10px"
                                }}
                            >
                                <strong>Total Earned:</strong>
                                {" "}
                                {result.total} points
                            </p>

                            <p
                                style={{
                                    fontSize: "18px",
                                    color: "#334155"
                                }}
                            >
                                <strong>Overall Score:</strong>
                                {" "}
                                {result.overall_total_score} points
                            </p>

                            {
                                result.low_effort && (
                                    <div
                                        style={{
                                            backgroundColor: "#fee2e2",
                                            padding: "16px",
                                            borderRadius: "12px",
                                            marginTop: "20px",
                                            color: "#b91c1c",
                                            fontWeight: "600",
                                            lineHeight: "28px"
                                        }}
                                    >
                                        We noticed this submission was rushed.
                                        Consider giving it another try.
                                    </div>
                                )
                            }
                        </div>
                    )
                }

            </div>

        </div>
    );
};

export default ExerciseComplete;