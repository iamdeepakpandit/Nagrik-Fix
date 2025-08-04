import plotly.graph_objects as go
import json

# Data from the provided JSON
data = {
  "market_projections": {
    "civic_engagement": {"2024": 1.5, "2025": 1.64, "2026": 1.79, "2027": 1.95, "2028": 2.12, "2029": 2.31, "2030": 2.52, "2031": 2.75, "2032": 2.99, "2033": 3.2},
    "smart_city": {"2024": 195.52, "2025": 219.32, "2026": 246.13, "2027": 276.21, "2028": 309.83, "2029": 358.09}
  }
}

# Extract data for civic engagement
civic_years = list(data["market_projections"]["civic_engagement"].keys())
civic_values = list(data["market_projections"]["civic_engagement"].values())

# Extract data for smart city (only up to 2029)
smart_years = list(data["market_projections"]["smart_city"].keys())
smart_values = list(data["market_projections"]["smart_city"].values())

# Create figure
fig = go.Figure()

# Add civic engagement line
fig.add_trace(go.Scatter(
    x=civic_years,
    y=civic_values,
    mode='lines+markers',
    name='Civic Engage',
    line=dict(color='#1FB8CD', width=3),
    marker=dict(size=8),
    cliponaxis=False,
    hovertemplate='Year: %{x}<br>Value: $%{y:.1f}b<extra></extra>'
))

# Add smart city line with secondary y-axis
fig.add_trace(go.Scatter(
    x=smart_years,
    y=smart_values,
    mode='lines+markers',
    name='Smart City',
    line=dict(color='#FFC185', width=3),
    marker=dict(size=8),
    cliponaxis=False,
    yaxis='y2',
    hovertemplate='Year: %{x}<br>Value: $%{y:.0f}b<extra></extra>'
))

# Update layout
fig.update_layout(
    title='Market Growth Projections',
    xaxis_title='Year',
    yaxis=dict(
        title='Civic Engage ($b)',
        side='left'
    ),
    yaxis2=dict(
        title='Smart City ($b)',
        side='right',
        overlaying='y'
    ),
    legend=dict(orientation='h', yanchor='bottom', y=1.05, xanchor='center', x=0.5),
    showlegend=True
)

fig.update_xaxes(title='Year')

# Save the chart
fig.write_image("market_growth_chart.png")