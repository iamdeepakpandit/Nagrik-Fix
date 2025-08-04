import plotly.graph_objects as go
import plotly.io as pio
import json

# Use the exact data provided
data = {
  "indicators": [
    {"metric": "Global Civic Engagement CAGR", "value": 9, "unit": "%", "color": "#2563eb"},
    {"metric": "Smart City Platform CAGR", "value": 13, "unit": "%", "color": "#059669"},
    {"metric": "India Govt Investment", "value": 197, "unit": "₹ Thousand Crores", "color": "#dc2626"},
    {"metric": "Mobile Device Ownership", "value": 95, "unit": "%", "color": "#7c3aed"},
    {"metric": "Citizens Prefer Mobile Apps", "value": 70, "unit": "%", "color": "#ea580c"},
    {"metric": "Expected Citizen Satisfaction", "value": 78, "unit": "%", "color": "#0891b2"}
  ]
}

# Extract data with proper abbreviations (keeping under 15 chars)
metrics = [
    "Civic Eng CAGR",
    "Smart City CAGR", 
    "Govt Investment",
    "Mobile Owner",
    "Prefer Mobile", 
    "Expect Satisf"
]

values = [item["value"] for item in data["indicators"]]
units = [item["unit"] for item in data["indicators"]]
colors = [item["color"] for item in data["indicators"]]

# Create text labels with values and units
text_labels = [f"{val} {unit}" for val, unit in zip(values, units)]

# Create horizontal bar chart
fig = go.Figure(go.Bar(
    x=values,
    y=metrics,
    orientation='h',
    marker=dict(color=colors),
    text=text_labels,
    textposition='outside',
    textfont=dict(size=12),
    cliponaxis=False
))

# Update layout with shortened title (under 40 chars)
fig.update_layout(
    title="NagrikFix Key Market Indicators",
    xaxis_title="Value",
    yaxis_title="Metrics"
)

# Update axes with extended range to accommodate text labels
fig.update_xaxes(showgrid=True, range=[0, max(values) * 1.3])
fig.update_yaxes(showgrid=False)

# Save the chart
fig.write_image("nagrikfix_market_indicators.png")