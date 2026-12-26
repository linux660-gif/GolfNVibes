import { Card } from "../common/Card";
import PeopleAltSharpIcon from '@mui/icons-material/PeopleAltSharp'; 
import Graph from "../common/Graph";

export default function Statistics(){
    return (
        <div className="flex gap-4">
            <Card title="Total Users" icon={ <PeopleAltSharpIcon /> } data="1,234" trend="+12%" duration="Last 30 days" />
            <Card title="Active Users" icon={ <PeopleAltSharpIcon /> } data="567" trend="+8%" duration="Last 30 days" />
            <Card title="New Signups" icon={ <PeopleAltSharpIcon /> } data="89" trend="+5%" duration="Last 30 days" />
            <Card title="Churn Rate" icon={ <PeopleAltSharpIcon /> } data="3.2%" trend="-1%" duration="Last 30 days" />
            
        </div>
        
    )
}


