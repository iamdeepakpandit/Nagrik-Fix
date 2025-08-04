import pandas as pd
import plotly.graph_objects as go
import json

# Load the data from the provided JSON
data = {
    "adoption_stats": [
        {"metric": "Mobile Device Ownership", "percentage": 95},
        {"metric": "Prefer Mobile Apps for Govt", "percentage": 70},
        {"metric": "Typical Citizen Satisfaction", "percentage": 78},
        {"metric": "Issue Resolution Time Reduction", "percentage": 25}
    ]
}

# Create adoption stats data
adoption_df = pd.DataFrame(data['adoption_stats'])

# Create abbreviated labels to fit character limit
adoption_df['metric_short'] = [
    'Mobile Device Own',
    'Prefer Mobile Gov',
    'Citizen Satisf',
    'Issue Reduct Time'
]

# Create the bar chart
fig = go.Figure()

fig.add_trace(go.Bar(
    x=adoption_df['metric_short'],
    y=adoption_df['percentage'],
    name='Platform Stats',
    hovertemplate='Metric: %{x}<br>Percentage: %{y}%<extra></extra>',
    cliponaxis=False
))

# Update layout
fig.update_layout(
    title='Civic Platform Adoption Stats',
    xaxis_title='Metrics',
    yaxis_title='Percentage (%)',
    showlegend=False
)

# Format y-axis to show percentages
fig.update_yaxes(ticksuffix='%', range=[0, 100])

# Save the chart
fig.write_image('civic_platform_stats.png')