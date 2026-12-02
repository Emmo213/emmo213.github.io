/**
 * ============================================================================
 * MONTHLY CORRIDOR TRAFFIC & VOLUME DATA
 * ============================================================================
 * Update the numbers below once a month, save this file, and commit/push.
 * Everything in the "Corridor Traffic & Volume Analytics" section of
 * index.html reads from this configuration automatically.
 */
window.CORRIDOR_TRAFFIC_DATA = {
  // Date-range note displayed in the footer
  compiledNote: "Corridor statistics compiled Nov 1 through Nov 30, 2026.",

  // Subtitle shown under the bar chart title
  chartSubtitle: "Highlighted bars denote peak and quietest hourly windows across all 30 days of November 2026.",

  // Y-axis ceiling for the 24-hour bar chart (set slightly above the highest hourly value)
  chartMaxVal: 4.0,

  // 4th KPI card ("Avg. Hourly Trains")
  avgHourlyCard: {
    label: "Avg. Hourly Trains",
    value: "2.07 / hr",
    sub: "All-train corridor average",
  },

  // 2nd Chart: Average Trains per Day by Day of Week
  dailyVolume: {
    title: "Average Trains per Day by Day of Week",
    subtitle: "Highlighted bars denote the busiest and quietest days of the week.",
    maxVal: 55, // Y-axis ceiling (set slightly above the highest daily average)
    days: [
      { day: "Mon", label: "Monday", value: 48.6 },
      { day: "Tue", label: "Tuesday", value: 51.0 },
      { day: "Wed", label: "Wednesday", value: 49.25 },
      { day: "Thu", label: "Thursday", value: 49.0 },
      { day: "Fri", label: "Friday", value: 49.25 },
      { day: "Sat", label: "Saturday", value: 49.0 },
      { day: "Sun", label: "Sunday", value: 51.4 },
    ],
  },

  modes: {
    all: {
      chartTitle: "Average Trains per Hour by Time of Day (EST) - All Trains",
      peakHours: [4],      // Hour(s) 0-23 highlighted in gold
      quietHour: 18,       // Hour 0-23 highlighted in gray
      kpis: [
        {
          label: "Daily Train Average",
          value: "49.67",
          sub: "1,490 total logged movements (30 days)",
        },
        {
          label: "Busiest Hour (EST)",
          value: "04:00 - 04:59",
          sub: "3.73 trains/hr avg. (peak window)",
        },
        {
          label: "Traffic Composition",
          value: "7.9% Amtrak",
          sub: "Lake Shore Limited & Floridian + 92.1% Freight",
        },
      ],
      // 24 values: average trains/hr for 00:00 through 23:00 EST
      hourly: [
        1.80, 2.33, 2.07, 2.33, 3.73, 3.13,
        2.47, 1.90, 2.37, 2.20, 2.07, 1.63,
        1.77, 2.03, 1.93, 1.57, 1.73, 1.57,
        1.03, 1.30, 1.60, 1.70, 2.03, 2.63,
      ],
    },

    freight: {
      chartTitle: "Average Freight Trains per Hour (EST) - Excluding Amtrak",
      peakHours: [23],     // Hour(s) 0-23 highlighted in gold
      quietHour: 18,       // Hour 0-23 highlighted in gray
      kpis: [
        {
          label: "Daily Freight Average",
          value: "45.73",
          sub: "1,372 freight movements (excluding Amtrak)",
        },
        {
          label: "Busiest Freight Hour",
          value: "23:00 - 23:59",
          sub: "2.63 freight trains/hr (2nd: 05:00 at 2.50/hr)",
        },
        {
          label: "24-Hour Freight Cadence",
          value: "Steady 24/7",
          sub: "Balanced intermodal, manifest & unit traffic",
        },
      ],
      // 24 values: average freight trains/hr for 00:00 through 23:00 EST
      hourly: [
        1.80, 1.47, 1.97, 2.03, 1.97, 2.50,
        2.40, 1.80, 2.37, 2.20, 1.97, 1.63,
        1.77, 2.03, 1.93, 1.57, 1.73, 1.57,
        1.03, 1.30, 1.60, 1.70, 2.03, 2.63,
      ],
    },
  },
};
