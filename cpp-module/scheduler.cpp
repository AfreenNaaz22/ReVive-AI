#include <iostream>
#include <vector>
#include <string>
#include <algorithm>
#include <sstream>

// Appointment structure
struct Appointment {
    int id;
    int patientId;
    int doctorId;
    int urgencyLevel; // 1 (Low) to 5 (Emergency / High Post-Accident Priority)
    int daysWaiting;
    int priorityScore;
};

// Function to calculate priority score based on urgency and waiting time
void calculatePriorities(std::vector<Appointment>& appointments) {
    for (auto& appt : appointments) {
        // Formula: Priority Score = (Urgency Level * 20) + (Days Waiting * 5)
        appt.priorityScore = (appt.urgencyLevel * 20) + (appt.daysWaiting * 5);
    }
}

int main(int argc, char* argv[]) {
    // Demo C++ appointment prioritization execution
    std::cout << "=== ReVive AI C++ Appointment Prioritization Engine ===" << std::endl;

    std::vector<Appointment> appointments = {
        {101, 1, 2, 5, 3, 0}, // Emergency post-accident
        {102, 2, 1, 2, 10, 0}, // Routine checkup
        {103, 3, 2, 4, 1, 0}, // Urgent suture removal
        {104, 4, 3, 1, 14, 0}  // General follow-up
    };

    calculatePriorities(appointments);

    // Sort by priority score descending
    std::sort(appointments.begin(), appointments.end(), [](const Appointment& a, const Appointment& b) {
        return a.priorityScore > b.priorityScore;
    });

    std::cout << "Optimized Appointment Schedule (Sorted by Priority):" << std::endl;
    for (const auto& appt : appointments) {
        std::cout << "Appointment ID: " << appt.id 
                  << " | Patient ID: " << appt.patientId 
                  << " | Urgency: " << appt.urgencyLevel 
                  << " | Priority Score: " << appt.priorityScore << std::endl;
    }

    return 0;
}
