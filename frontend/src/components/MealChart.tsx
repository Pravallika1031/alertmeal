import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts';

const weeklyData = [
  { day: 'Mon', breakfast: 1, lunch: 1, dinner: 1 },
  { day: 'Tue', breakfast: 1, lunch: 0, dinner: 1 },
  { day: 'Wed', breakfast: 1, lunch: 1, dinner: 1 },
  { day: 'Thu', breakfast: 0, lunch: 1, dinner: 1 },
  { day: 'Fri', breakfast: 1, lunch: 1, dinner: 0 },
  { day: 'Sat', breakfast: 1, lunch: 1, dinner: 1 },
  { day: 'Sun', breakfast: 1, lunch: 1, dinner: 1 },
];

const mealDistribution = [
  { name: 'Completed', value: 18, color: 'hsl(130, 70%, 45%)' },
  { name: 'Skipped', value: 3, color: 'hsl(0, 85%, 60%)' },
];

export const MealChart = () => {
  return (
    <div className="space-y-6">
      {/* Weekly Bar Chart */}
      <div>
        <h3 className="text-lg font-semibold mb-3">Weekly Meal Pattern</h3>
        <ResponsiveContainer width="100%" height={200}>
          <BarChart data={weeklyData}>
            <CartesianGrid strokeDasharray="3 3" className="opacity-30" />
            <XAxis dataKey="day" />
            <YAxis domain={[0, 3]} />
            <Tooltip 
              formatter={(value, name) => [
                value === 1 ? 'Completed' : 'Skipped', 
                typeof name === 'string' ? name.charAt(0).toUpperCase() + name.slice(1) : name
              ]}
            />
            <Bar dataKey="breakfast" fill="hsl(45, 100%, 60%)" name="Breakfast" />
            <Bar dataKey="lunch" fill="hsl(130, 70%, 45%)" name="Lunch" />
            <Bar dataKey="dinner" fill="hsl(25, 95%, 65%)" name="Dinner" />
          </BarChart>
        </ResponsiveContainer>
      </div>

      {/* Completion Rate Pie Chart */}
      <div>
        <h3 className="text-lg font-semibold mb-3">This Week's Success Rate</h3>
        <div className="flex items-center justify-center">
          <ResponsiveContainer width="100%" height={150}>
            <PieChart>
              <Pie
                data={mealDistribution}
                cx="50%"
                cy="50%"
                innerRadius={40}
                outerRadius={60}
                paddingAngle={5}
                dataKey="value"
              >
                {mealDistribution.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.color} />
                ))}
              </Pie>
              <Tooltip formatter={(value) => [`${value} meals`, 'Count']} />
            </PieChart>
          </ResponsiveContainer>
        </div>
        <div className="flex justify-center gap-4 mt-2">
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 rounded-full bg-success"></div>
            <span className="text-sm">Completed (86%)</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 rounded-full bg-destructive"></div>
            <span className="text-sm">Skipped (14%)</span>
          </div>
        </div>
      </div>
    </div>
  );
};