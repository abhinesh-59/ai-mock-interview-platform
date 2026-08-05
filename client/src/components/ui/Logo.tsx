function Logo() {
  return (
    <div className="flex items-center gap-2 cursor-pointer">
      <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-600 text-white text-xl font-bold shadow-md">
        AI
      </div>

      <div className="flex flex-col">
        <span className="text-lg font-bold">
          AI Mock
        </span>

        <span className="text-xs text-gray-500">
          Interview Platform
        </span>
      </div>
    </div>
  );
}

export default Logo;