import React, { useEffect, useState } from 'react';
import {
    MapContainer,
    TileLayer,
    Marker,
    Popup,
    useMap
} from 'react-leaflet';

import 'leaflet/dist/leaflet.css';
import L from 'leaflet';

delete L.Icon.Default.prototype._getIconUrl;

L.Icon.Default.mergeOptions({
    iconRetinaUrl:
        'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon-2x.png',
    iconUrl:
        'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png',
    shadowUrl:
        'https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png'
});

function RecenterMap({ position }) {
    const map = useMap();

    useEffect(() => {
        map.setView(position, 15);
    }, [position, map]);

    return null;
}

const LiveTracking = () => {
    const [position, setPosition] = useState([
        28.6139,
        77.2090
    ]);

    useEffect(() => {
        if (!navigator.geolocation) return;

        navigator.geolocation.getCurrentPosition((pos) => {
            localStorage.setItem(
                'lat',
                pos.coords.latitude
            );

            localStorage.setItem(
                'lng',
                pos.coords.longitude
            );

            setPosition([
                pos.coords.latitude,
                pos.coords.longitude
            ]);
        });

        const watchId = navigator.geolocation.watchPosition(
            (pos) => {
                localStorage.setItem(
                    'lat',
                    pos.coords.latitude
                );

                localStorage.setItem(
                    'lng',
                    pos.coords.longitude
                );

                setPosition([
                    pos.coords.latitude,
                    pos.coords.longitude
                ]);
            }
        );

        return () => {
            navigator.geolocation.clearWatch(watchId);
        };
    }, []);

    return (
        <MapContainer
            center={position}
            zoom={15}
            scrollWheelZoom={true}
            className="h-full w-full"
            style={{ zIndex: 1 }}
        >
            <RecenterMap position={position} />

            <TileLayer
                attribution="&copy; OpenStreetMap contributors"
                url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
            />

            <Marker position={position}>
                <Popup>
                    Current Location
                </Popup>
            </Marker>
        </MapContainer>
    );
};

export default LiveTracking;