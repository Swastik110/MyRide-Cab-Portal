const axios = require('axios');
const captainModel = require('../models/captain.model');

module.exports.getAddressCoordinate = async (address) => {

    if (!address) {
        throw new Error('Address is required');
    }

    try {

        const response = await axios.get(
            'https://nominatim.openstreetmap.org/search',
            {
                params: {
                    q: address,
                    format: 'json',
                    limit: 1,
                    countrycodes: 'in'
                },
                headers: {
                    'User-Agent': 'RideFlow'
                }
            }
        );

        if (!response.data.length) {
            throw new Error('Address not found');
        }

        return {
            ltd: parseFloat(response.data[0].lat),
            lng: parseFloat(response.data[0].lon)
        };

    } catch (err) {
        console.error(err);
        throw err;
    }
};

module.exports.getDistanceTime = async (origin, destination) => {

    if (!origin || !destination) {
        throw new Error('Origin and destination are required');
    }

    try {

        const originCoords =
            await module.exports.getAddressCoordinate(origin);

        const destinationCoords =
            await module.exports.getAddressCoordinate(destination);

        const url =
            `https://router.project-osrm.org/route/v1/driving/` +
            `${originCoords.lng},${originCoords.ltd};` +
            `${destinationCoords.lng},${destinationCoords.ltd}` +
            `?overview=false`;

        const response = await axios.get(url);

        if (
            !response.data.routes ||
            !response.data.routes.length
        ) {
            throw new Error('No route found');
        }

        const route = response.data.routes[0];

        return {
            distance: {
                text: `${(route.distance / 1000).toFixed(1)} km`,
                value: route.distance
            },
            duration: {
                text: `${Math.round(route.duration / 60)} mins`,
                value: route.duration
            }
        };

    } catch (err) {
        console.error(err);
        throw err;
    }
};

module.exports.getAutoCompleteSuggestions = async (input, lat, lon) => {

    if (!input) {
        throw new Error('Input is required');
    }

    try {

        const response = await axios.get(
            'https://nominatim.openstreetmap.org/search',
            {
                params: {
                    q: input,
                    format: 'json',
                    addressdetails: 1,
                    countrycodes: 'in',
                    limit: 5,

                    bounded: 1,

                    viewbox:
                       `${Number(lon)-0.25},
                        ${Number(lat)+0.25},
                        ${Number(lon)+0.25},
                        ${Number(lat)-0.25}`
                        },
                        
                headers: {
                    'User-Agent': 'RideFlow'
                }
            }
        );

        return response.data.map(
            item => item.display_name
        );

    } catch (err) {
        console.error(err);
        throw err;
    }
};

module.exports.getCaptainsInTheRadius = async (ltd, lng, radius) => {

    // radius in km


    const captains = await captainModel.find({
        location: {
            $geoWithin: {
                $centerSphere: [ [ ltd, lng ], radius / 6371 ]
            }
        }
    });

    return captains;


}