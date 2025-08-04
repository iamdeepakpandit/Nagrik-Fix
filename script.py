import json
from datetime import datetime, timedelta
import random

# Create comprehensive sample data for NagrikFix platform
def create_nagrikfix_data():
    # Issue categories
    categories = [
        {"id": 1, "name": "Potholes", "icon": "🕳️", "department": "Public Works", "sla_hours": 48},
        {"id": 2, "name": "Garbage Dumps", "icon": "🗑️", "department": "Sanitation", "sla_hours": 12},
        {"id": 3, "name": "Waterlogging", "icon": "💧", "department": "Drainage", "sla_hours": 24},
        {"id": 4, "name": "Streetlight Outages", "icon": "💡", "department": "Electricity", "sla_hours": 72},
        {"id": 5, "name": "Open Manholes", "icon": "⚠️", "department": "Utilities", "sla_hours": 6},
        {"id": 6, "name": "Illegal Encroachments", "icon": "🚧", "department": "Enforcement", "sla_hours": 168},
        {"id": 7, "name": "Broken Traffic Lights", "icon": "🚦", "department": "Traffic Police", "sla_hours": 48},
        {"id": 8, "name": "Stray Animals", "icon": "🐶", "department": "Animal Welfare", "sla_hours": 24}
    ]

    # Sample locations (major Indian cities)
    locations = [
        {"lat": 28.6139, "lng": 77.2090, "city": "New Delhi", "area": "Connaught Place"},
        {"lat": 19.0760, "lng": 72.8777, "city": "Mumbai", "area": "Andheri West"},
        {"lat": 12.9716, "lng": 77.5946, "city": "Bangalore", "area": "Koramangala"},
        {"lat": 13.0827, "lng": 80.2707, "city": "Chennai", "area": "Anna Nagar"},
        {"lat": 22.5726, "lng": 88.3639, "city": "Kolkata", "area": "Salt Lake"},
        {"lat": 18.5204, "lng": 73.8567, "city": "Pune", "area": "Baner"},
        {"lat": 23.0225, "lng": 72.5714, "city": "Ahmedabad", "area": "Satellite"},
        {"lat": 17.3850, "lng": 78.4867, "city": "Hyderabad", "area": "HITEC City"}
    ]

    # Generate sample issues
    issues = []
    statuses = ["Under Review", "Forwarded to Authority", "In Progress", "Resolved", "Closed"]
    priorities = ["High", "Medium", "Low"]
    
    for i in range(50):
        category = random.choice(categories)
        location = random.choice(locations)
        created_date = datetime.now() - timedelta(days=random.randint(1, 90))
        
        # Determine status based on age
        days_old = (datetime.now() - created_date).days
        if days_old < 1:
            status = "Under Review"
        elif days_old < 3:
            status = random.choice(["Under Review", "Forwarded to Authority"])
        elif days_old < 10:
            status = random.choice(["Forwarded to Authority", "In Progress"])
        else:
            status = random.choice(["In Progress", "Resolved", "Closed"])
        
        issue = {
            "id": f"NF{str(i+1).zfill(6)}",
            "category": category["name"],
            "category_id": category["id"],
            "title": f"{category['name']} issue at {location['area']}, {location['city']}",
            "description": f"Reported {category['name'].lower()} causing inconvenience to residents in {location['area']}",
            "location": location,
            "status": status,
            "priority": random.choice(priorities),
            "created_date": created_date.isoformat(),
            "department": category["department"],
            "sla_hours": category["sla_hours"],
            "upvotes": random.randint(0, 50),
            "comments": random.randint(0, 15),
            "estimated_resolution": (created_date + timedelta(hours=category["sla_hours"])).isoformat(),
            "reporter": f"User{random.randint(1000, 9999)}",
            "photo_available": random.choice([True, False])
        }
        issues.append(issue)

    # Generate user data
    users = []
    for i in range(100):
        user = {
            "id": f"user{i+1}",
            "role": random.choice(["Registered User", "Visitor"]) if i < 90 else random.choice(["Government Official", "Moderator"]),
            "reports_count": random.randint(0, 25),
            "city": random.choice([loc["city"] for loc in locations]),
            "joined_date": (datetime.now() - timedelta(days=random.randint(30, 365))).isoformat()
        }
        users.append(user)

    # Department statistics
    departments = {}
    for category in categories:
        dept_issues = [issue for issue in issues if issue["department"] == category["department"]]
        resolved_issues = [issue for issue in dept_issues if issue["status"] in ["Resolved", "Closed"]]
        
        departments[category["department"]] = {
            "total_issues": len(dept_issues),
            "resolved_issues": len(resolved_issues),
            "resolution_rate": round(len(resolved_issues) / max(len(dept_issues), 1) * 100, 1),
            "avg_resolution_time": random.randint(12, 120),  # hours
            "active_issues": len(dept_issues) - len(resolved_issues)
        }

    # Platform statistics
    platform_stats = {
        "total_reports": len(issues),
        "resolved_reports": len([issue for issue in issues if issue["status"] in ["Resolved", "Closed"]]),
        "active_users": len([user for user in users if user["reports_count"] > 0]),
        "departments_connected": len(departments),
        "avg_response_time": "18 hours",
        "citizen_satisfaction": "78%",
        "cities_covered": len(set([issue["location"]["city"] for issue in issues]))
    }

    return {
        "categories": categories,
        "issues": issues,
        "users": users,
        "departments": departments,
        "platform_stats": platform_stats,
        "locations": locations
    }

# Generate and save the data
nagrik_data = create_nagrikfix_data()

# Save to JSON file
with open('nagrikfix_data.json', 'w', encoding='utf-8') as f:
    json.dump(nagrik_data, f, indent=2, ensure_ascii=False)

print("NagrikFix sample data generated successfully!")
print(f"Generated {len(nagrik_data['issues'])} sample issues")
print(f"Categories: {len(nagrik_data['categories'])}")
print(f"Users: {len(nagrik_data['users'])}")
print(f"Departments: {len(nagrik_data['departments'])}")

# Display sample statistics
print("\n=== Platform Statistics ===")
for key, value in nagrik_data['platform_stats'].items():
    print(f"{key.replace('_', ' ').title()}: {value}")

print("\n=== Sample Issues ===")
for issue in nagrik_data['issues'][:5]:
    print(f"ID: {issue['id']} | {issue['category']} | Status: {issue['status']} | Location: {issue['location']['city']}")