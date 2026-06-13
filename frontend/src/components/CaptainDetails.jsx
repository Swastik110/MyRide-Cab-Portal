import React, { useContext } from 'react';
import { CaptainDataContext } from '../context/CapatainContext';

const CaptainDetails = () => {
    const { captain } = useContext(CaptainDataContext);

    return (
        <div>
            {/* Header */}
            <div className="flex items-center justify-between">
                <div className="flex items-center justify-start gap-3">
                    <img
                        className="h-10 w-10 rounded-full object-cover"
                        src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRdlMd7stpWUCmjpfRjUsQ72xSWikidbgaI1w&s"
                        alt="Captain"
                    />

                    <h4 className="text-lg font-medium capitalize">
                        {captain?.fullname?.firstname} {captain?.fullname?.lastname}
                    </h4>
                </div>

                <div className="text-right">
                    <h4 className="text-xl font-semibold capitalize">
                        {captain?.vehicle?.color}
                    </h4>

                    <p className="text-sm text-gray-600 capitalize">
                        {captain?.vehicle?.vehicleType}
                    </p>
                </div>
            </div>

            {/* Stats Section */}
            <div className="flex p-3 mt-8 bg-gray-100 rounded-xl justify-center gap-8 items-start">

                <div className="text-center">
                    <i className="ri-car-line text-3xl mb-2"></i>

                    <h5 className="text-lg font-medium">
                        {captain?.vehicle?.plate}
                    </h5>

                    <p className="text-sm text-gray-600">
                        Vehicle Number
                    </p>
                </div>

                <div className="text-center">
                    <i className="ri-user-line text-3xl mb-2"></i>

                    <h5 className="text-lg font-medium">
                        {captain?.vehicle?.capacity}
                    </h5>

                    <p className="text-sm text-gray-600">
                        Capacity
                    </p>
                </div>

                <div className="text-center">
                    <i className="ri-steering-2-line text-3xl mb-2"></i>

                    <h5 className="text-lg font-medium capitalize">
                        {captain?.vehicle?.vehicleType}
                    </h5>

                    <p className="text-sm text-gray-600">
                        Vehicle Type
                    </p>
                </div>

            </div>
        </div>
    );
};

export default CaptainDetails;