import React from "react";

export default function TextBlock() {
    return (
        <div className="bg-gray-400 h-full">
            <h1 className="text-3xl font-bold text-black text-center py-10 mb-14 border-b border-b-black">Text Block</h1>

            <div className="px-4 pt-3 pb-6">
                {/* <!-- Text Block --> */}
                <div className="text-block-container">
                    <div className="text-block">
                        <span className="text-sub-title">who we are</span>
                        <h3 className="text-title">
                            Inspiring progress in Sri Lanka
                        </h3>
                        <div className="space-y-2.5">
                            <p className="text-paragraph">
                                From its beginnings in 1843, when The Economist newspaper was founded by a Scottish hat manufacturer to further the cause of free trade, The Economist Group has evolved into a staunchly independent global media and information-services company with intelligent brands for an international audience.
                            </p>
                            <p className="text-paragraph">
                                Over time, the newspaper has helped readers grasp the great drivers of change, from technology to geopolitics, finance and economics. It added a dedicated section on the United States in 1942 and a China section in 2012. It expanded successfully into North America, which became its largest market. To serve decision-makers in businesses and beyond, the Economist Intelligence Unit (EIU) became a leader in country analysis and forecasting. Live events around the world brought global thought-leaders together to discuss critical topics at roundtables and summits.
                            </p>
                        </div>
                    </div>
                </div>
            </div>

        </div>
    );
} 