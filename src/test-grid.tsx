import React from "react"

const TestGrid = () => {
  return (
    <div className="p-4">
      <h1 className="text-2xl font-bold mb-4">Grid Test</h1>
      <div className="grid grid-cols-3 gap-3">
        <div className="bg-blue-500 text-white p-4 rounded">Item 1</div>
        <div className="bg-green-500 text-white p-4 rounded">Item 2</div>
        <div className="bg-red-500 text-white p-4 rounded">Item 3</div>
        <div className="bg-yellow-500 text-white p-4 rounded">Item 4</div>
        <div className="bg-purple-500 text-white p-4 rounded">Item 5</div>
        <div className="bg-pink-500 text-white p-4 rounded">Item 6</div>
      </div>
    </div>
  )
}

export default TestGrid