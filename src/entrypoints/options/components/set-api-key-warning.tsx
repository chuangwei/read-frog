import { Link } from "react-router"

export function SetApiKeyWarning() {
  return (
    <div className="text-xs bg-warning px-2 rounded-md flex items-center gap-1 border border-warning-border">
      请在
      {" "}
      <Link to="/api-providers" className="text-blue-500 hover:underline">API 提供商</Link>
      {" "}
      页设置 API Key
    </div>
  )
}
