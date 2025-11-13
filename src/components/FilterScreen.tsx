import React, { useState } from 'react';
import { MenuItem } from '../types';

// Interface defining the expected props for this component
interface FilterProps {
  menu: MenuItem[]; // Array of menu items passed into the component
}

// Functional component for filtering menu items by course type
const FilterScreen: React.FC<FilterProps> = ({ menu }) => {
  // State variable to store the selected filter option
  const [filter, setFilter] = useState<'All' | 'Starter' | 'Main' | 'Dessert'>('All');

  // Filter the menu based on the selected course
  // If "All" is selected, display the full menu
  const filteredMenu = filter === 'All' ? menu : menu.filter(item => item.course === filter);

  return (
    <div style={styles.container}>
      {/* Title of the screen */}
      <h1 style={styles.title}>🍽️ Filter by Course</h1>

      {/* Dropdown menu to select course filter */}
      <select value={filter} onChange={e => setFilter(e.target.value as any)} style={styles.select}>
        <option value="All">All</option>
        <option value="Starter">Starters</option>
        <option value="Main">Mains</option>
        <option value="Dessert">Desserts</option>
      </select>

      {/* List showing filtered menu items */}
      <ul style={styles.list}>
        {filteredMenu.map(item => (
          <li key={item.id}>
            {item.name} - R{item.price} ({item.course})
          </li>
        ))}
      </ul>
    </div>
  );
};

// Inline styling for component elements
const styles: Record<string, React.CSSProperties> = {
  container: { padding: '2rem', fontFamily: 'Poppins, sans-serif' }, // Main container styling
  title: { fontSize: '2rem', textAlign: 'center', marginBottom: '1rem' }, // Title text styling
  select: { padding: '0.6rem', borderRadius: '8px', fontSize: '1rem', marginBottom: '1rem' }, // Dropdown styling
  list: { listStyle: 'none', padding: 0 }, // List styling
};

// Export the component for use in other parts of the app
export default FilterScreen;
