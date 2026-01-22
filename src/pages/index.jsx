import React, { useState } from 'react';
import Button from '../components/Button.jsx';
import BarChart from '../components/BarChart.jsx';
import MapView from '../components/MapView.jsx';

// Sample data for the bar chart
const chartData = [
  { name: 'Jan', value: 65 },
  { name: 'Feb', value: 59 },
  { name: 'Mar', value: 80 },
  { name: 'Apr', value: 81 },
  { name: 'May', value: 56 },
  { name: 'Jun', value: 95 },
];

// Sample markers for the map
const mapMarkers = [
  { lon: -122.4194, lat: 37.7749, label: 'San Francisco' },
  { lon: -73.9857, lat: 40.7484, label: 'New York' },
  { lon: -0.1276, lat: 51.5074, label: 'London' },
  { lon: 139.6917, lat: 35.6895, label: 'Tokyo' },
];

const IndexPage = () => {
  const [clickedCoord, setClickedCoord] = useState(null);

  const handleMapClick = (coordinate) => {
    setClickedCoord(coordinate);
    console.log('Map clicked at:', coordinate);
  };

  return (
    <main className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <header className="bg-gradient-to-r from-blue-600 to-purple-600 text-white py-16">
        <div className="container mx-auto px-4">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">
            Gatsby + SCSS + Tailwind + Storybook
          </h1>
          <p className="text-xl text-blue-100 mb-8">
            With D3.js charts and OpenLayers maps
          </p>
          <div className="flex flex-wrap gap-4">
            <Button variant="secondary" size="large">
              Get Started
            </Button>
            <Button variant="outline" size="large" className="border-white text-white hover:bg-white/10">
              Documentation
            </Button>
          </div>
        </div>
      </header>

      {/* Buttons Section */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-gray-900 mb-8">
            Button Components (Tailwind CSS)
          </h2>
          
          <div className="card-scss mb-8">
            <h3 className="card-scss__header">Button Variants</h3>
            <div className="flex flex-wrap gap-4">
              <Button variant="primary">Primary</Button>
              <Button variant="secondary">Secondary</Button>
              <Button variant="success">Success</Button>
              <Button variant="danger">Danger</Button>
              <Button variant="outline">Outline</Button>
            </div>
          </div>

          <div className="card-scss">
            <h3 className="card-scss__header">Button Sizes</h3>
            <div className="flex flex-wrap items-center gap-4">
              <Button size="small">Small</Button>
              <Button size="medium">Medium</Button>
              <Button size="large">Large</Button>
              <Button disabled>Disabled</Button>
            </div>
          </div>
        </div>
      </section>

      {/* D3 Chart Section */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-gray-900 mb-8">
            D3.js Bar Chart
          </h2>
          
          <div className="card-scss">
            <h3 className="card-scss__header">Monthly Sales Data</h3>
            <div className="card-scss__content">
              <BarChart 
                data={chartData} 
                width={600} 
                height={350} 
              />
            </div>
          </div>
        </div>
      </section>

      {/* OpenLayers Map Section */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-gray-900 mb-8">
            OpenLayers Map
          </h2>
          
          <div className="card-scss">
            <h3 className="card-scss__header">Interactive World Map</h3>
            <div className="card-scss__content">
              <MapView
                center={[0, 30]}
                zoom={2}
                markers={mapMarkers}
                onMapClick={handleMapClick}
              />
              {clickedCoord && (
                <p className="mt-4 text-sm text-gray-600">
                  Last clicked coordinates: {clickedCoord.join(', ')}
                </p>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* SCSS Features Demo */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-gray-900 mb-8">
            SCSS Features Demo
          </h2>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            <div className="card-scss">
              <h3 className="card-scss__header">Variables</h3>
              <p className="card-scss__content">
                SCSS variables for colors, spacing, and typography are used throughout the project.
              </p>
            </div>
            
            <div className="card-scss">
              <h3 className="card-scss__header">Mixins</h3>
              <p className="card-scss__content">
                Reusable mixins for responsive design, flexbox centering, and shadows.
              </p>
            </div>
            
            <div className="card-scss">
              <h3 className="card-scss__header">Nesting</h3>
              <p className="card-scss__content">
                BEM-style component classes with SCSS nesting for better organization.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-8">
        <div className="container mx-auto px-4 text-center">
          <p className="text-gray-400">
            Built with Gatsby 5, SCSS, Tailwind CSS, Storybook, D3.js, and OpenLayers
          </p>
        </div>
      </footer>
    </main>
  );
};

export default IndexPage;

export const Head = () => <title>Gatsby SCSS Tailwind Project</title>;
