const express = require("express");
const router = express.Router();
const db = require("../db");

router.post("/award", (req, res) => {

    const {
        user_id,
        activity_type,
        performance_percentage
    } = req.body;

    // Validation
    if (
        user_id === undefined ||
        !activity_type ||
        performance_percentage === undefined
    ) {
        return res.status(400).json({
            message: "Missing required fields"
        });
    }

    // Percentage range validation
    if (
        performance_percentage < 0 ||
        performance_percentage > 100
    ) {
        return res.status(400).json({
            message: "Performance must be between 0 and 100"
        });
    }

    // Base points
    const base = 30;

    let bonus = 0;
    let low_effort = false;

    // Low effort logic
    if (performance_percentage < 20) {

        bonus = 0;
        low_effort = true;

    } else {

        bonus = performance_percentage * 0.3;

        // Cap bonus at 30
        if (bonus > 30) {
            bonus = 30;
        }
    }

    // Total earned for this event
    const total = base + bonus;

    // Insert scoring event
    const insertQuery = `
        INSERT INTO score_events
        (
            user_id,
            activity_type,
            performance_percentage,
            base_points,
            bonus_points,
            total_points,
            low_effort
        )
        VALUES (?, ?, ?, ?, ?, ?, ?)
    `;

    db.query(
        insertQuery,
        [
            user_id,
            activity_type,
            performance_percentage,
            base,
            bonus,
            total,
            low_effort
        ],
        (err) => {

            if (err) {

                return res.status(500).json({
                    message: "Insert failed"
                });
            }

            // Update cumulative user score
            const updateQuery = `
                UPDATE users
                SET total_points = total_points + ?
                WHERE id = ?
            `;

            db.query(
                updateQuery,
                [total, user_id],
                (err2) => {

                    if (err2) {

                        return res.status(500).json({
                            message: "User update failed"
                        });
                    }

                    // Fetch updated total score
                    const selectQuery = `
                        SELECT total_points
                        FROM users
                        WHERE id = ?
                    `;

                    db.query(
                        selectQuery,
                        [user_id],
                        (err3, result) => {

                            if (err3) {

                                return res.status(500).json({
                                    message: "Fetching total score failed"
                                });
                            }

                            // Final response
                            res.json({
                                base,
                                bonus,
                                total,
                                overall_total_score: result[0].total_points,
                                low_effort
                            });
                        }
                    );
                }
            );
        }
    );
});

module.exports = router;