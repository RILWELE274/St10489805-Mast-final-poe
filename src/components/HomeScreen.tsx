import React from 'react';
import { MenuItem } from '../types';

// Define the expected props for this component
interface HomeProps {
  menu: MenuItem[]; // Array of menu items passed into the component
}

// Functional component displaying the complete menu grouped by course
const HomeScreen: React.FC<HomeProps> = ({ menu }) => {
  // Define the different course types
  const courses = ['Starter', 'Main', 'Dessert'] as const;

  // Function to calculate the average price of a specific course
  const averagePrice = (course: string) => {
    const filtered = menu.filter(item => item.course === course); // Filter menu items by course type
    if (filtered.length === 0) return 0; // Avoid division by zero if no items exist
    const total = filtered.reduce((sum, item) => sum + item.price, 0); // Calculate total price
    return (total / filtered.length).toFixed(2); // Return average price with 2 decimal places
  };

  return (
    <div style={styles.container}>
      {/* Main title for the page */}
      <h1 style={styles.title}>🍴 Complete Menu</h1>

      {/* Loop through each course and display items belonging to it */}
      {courses.map(course => (
        <div key={course} style={styles.courseSection}>
          {/* Course title */}
          <h2>{course}s</h2>

          {/* Display average price for each course */}
          <p>Average Price: R{averagePrice(course)}</p>

          {/* Display the list of menu items for this course */}
          <ul>
            {menu
              .filter(item => item.course === course)
              .map(item => (
                <li key={item.id}>
                  {item.name} - R{item.price}
                </li>
              ))}
          </ul>
        </div>
      ))}
    </div>
  );
};

// Inline styles for the component layout and colors
const styles: Record<string, React.CSSProperties> = {
  container: {
    padding: '2rem',
    fontFamily: 'Poppins, sans-serif',
    backgroundColor: '#fff8f2', // Soft background for readability
    color: '#333', // Text color
  },
  title: {
    textAlign: 'center', // Center the title text
    fontSize: '2rem',
    marginBottom: '1rem',
  },
  courseSection: {
    marginBottom: '2rem', // Space between sections
    backgroundColor: '#ffe6cc', // Light orange section background
    padding: '1rem',
    borderRadius: '12px', // Rounded corners
  },
};

// Export the HomeScreen component for use elsewhere in the app
export default HomeScreen;

