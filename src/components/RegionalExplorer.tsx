import { useState } from 'react';
import { MapPin, ArrowUpRight, Compass } from 'lucide-react';

const regions = [
  {
    id: 'north-central',
    name: 'North Central',
    states: ['Benue', 'Kogi', 'Kwara', 'Nasarawa', 'Niger', 'Plateau', 'FCT'],
  },
  {
    id: 'north-east',
    name: 'North East',
    states: ['Adamawa', 'Bauchi', 'Borno', 'Gombe', 'Taraba', 'Yobe'],
  },
  {
    id: 'north-west',
    name: 'North West',
    states: ['Jigawa', 'Kaduna', 'Kano', 'Katsina', 'Kebbi', 'Sokoto', 'Zamfara'],
  },
  {
    id: 'south-east',
    name: 'South East',
    states: ['Abia', 'Anambra', 'Ebonyi', 'Enugu', 'Imo'],
  },
  {
    id: 'south-south',
    name: 'South South',
    states: ['Akwa Ibom', 'Bayelsa', 'Cross River', 'Delta', 'Edo', 'Rivers'],
  },
  {
    id: 'south-west',
    name: 'South West',
    states: ['Ekiti', 'Lagos', 'Ogun', 'Ondo', 'Osun', 'Oyo'],
  },
];

export default function RegionalExplorer() {
  const [selectedRegion, setSelectedRegion] = useState(regions[0]);

  return (
    <section className="regional-section" id="national-reach">
      <div className="section-wrap">

        <div className="regional-heading">
          <div>
            <div className="eyebrow eyebrow-muted">
              <span /> NATIONAL GEOGRAPHIC EXPLORER
            </div>

            <h2>One nation. Six geopolitical zones.</h2>

            <p>
              Explore Nigeria's geographical regions and the states
              that make up each zone.
            </p>
          </div>

          <div className="regional-badge">
            <Compass size={17} />
            <span>EXPLORE NIGERIA</span>
          </div>
        </div>

        <div className="regional-layout">

          <div className="region-list">
            {regions.map((region) => (
              <button
                key={region.id}
                type="button"
                className={`region-button ${
                  selectedRegion.id === region.id ? 'active' : ''
                }`}
                onClick={() => setSelectedRegion(region)}
                aria-pressed={selectedRegion.id === region.id}
              >
                <span className="region-indicator" />

                <span>{region.name}</span>

                <ArrowUpRight size={17} />
              </button>
            ))}
          </div>

          <div className="region-detail">

            <div className="region-detail-top">
              <div>
                <span className="detail-label">SELECTED GEOPOLITICAL ZONE</span>
                <h3>{selectedRegion.name}</h3>
              </div>

              <div className="region-icon">
                <MapPin size={23} />
              </div>
            </div>

            <p className="region-description">
              Explore the states within Nigeria's {selectedRegion.name}
              geopolitical zone.
            </p>

            <div className="states-grid">
              {selectedRegion.states.map((state) => (
                <div className="state-item" key={state}>
                  <MapPin size={14} />
                  {state}
                </div>
              ))}
            </div>

            <div className="region-footer">
              <span>
                {selectedRegion.states.length} listed locations
              </span>

              <span className="verified-label">
                GEOGRAPHIC REFERENCE
              </span>
            </div>

          </div>

        </div>

        <p className="regional-disclaimer">
          Geographic reference information only. This section does not
          indicate party offices, membership distribution or political
          activity in any state.
        </p>

      </div>
    </section>
  );
}