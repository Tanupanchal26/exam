
export default function DashboardPage() {
    return (
        <div className="p-8">
            <h1 className="text-3xl font-bold mb-4">Dashboard</h1>
            <p className="text-gray-600">Welcome to TANYA'S dashboard!</p>

            <div className="mt-8">
                <h2 className="text-xl font-semibold mb-4">Navigation</h2>
                <ul className="space-y-2">
                    <li>
                        <a href="/dashboard/profile" className="text-black-600 hover:underline">
                            Profile Settings
                        </a>
                    </li>
                    <li>
                        <a href="/dashboard/settings" className="text-black-600 hover:underline">
                            General Settings
                        </a>
                    </li>
                    <li>
                        <a href="/dashboard/profile/johndoe" className="text-black-600 hover:underline ">
                            View TANYA PANCHAL Profile
                        </a>
                    </li>
                </ul>
            </div>
        </div>
    );
}
