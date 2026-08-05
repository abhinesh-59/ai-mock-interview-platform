function HeroPreview() {
  return (
    <div className="w-full max-w-md rounded-3xl border border-gray-200 bg-white p-6 shadow-xl">

      <h3 className="mb-6 text-xl font-bold">
        Interview Analytics
      </h3>

      <div className="space-y-5">

        <div>
          <div className="mb-2 flex justify-between">
            <span>AI Interview</span>
            <span className="font-bold">94%</span>
          </div>

          <div className="h-3 rounded-full bg-gray-200">
            <div className="h-3 w-[94%] rounded-full bg-blue-600"></div>
          </div>
        </div>

        <div>
          <div className="mb-2 flex justify-between">
            <span>Resume ATS</span>
            <span className="font-bold">98%</span>
          </div>

          <div className="h-3 rounded-full bg-gray-200">
            <div className="h-3 w-[98%] rounded-full bg-green-500"></div>
          </div>
        </div>

        <div>
          <div className="mb-2 flex justify-between">
            <span>Coding Round</span>
            <span className="font-bold">91%</span>
          </div>

          <div className="h-3 rounded-full bg-gray-200">
            <div className="h-3 w-[91%] rounded-full bg-purple-500"></div>
          </div>
        </div>

      </div>
    </div>
  );
}

export default HeroPreview;