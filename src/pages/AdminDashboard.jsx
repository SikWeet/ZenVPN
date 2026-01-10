import { useState, useEffect } from 'react';
import AdminDashboardUsers from '../components/AdminDashboardUsers.jsx';
import AdminDashboardServers from '../components/AdminDashboardServers.jsx';
import { get_servers, get_users } from '../api/admin.js';
import AdminDashboardServerStat from '../components/AdminDashboardServerStat.jsx';

export default function AdminDashboard() {
	const [loading, setLoading] = useState(true)
   const [visible, setVisible] = useState(false);
   const [particles, setParticles] = useState(false);
	const [users, setUsers] = useState([]);
	const [servers, setServers] = useState([]);

	useEffect(() => {
		fetchData();
	}, []);

	const fetchData = async () => {
		try {
			const [usersData, serversData] = await Promise.all([
				get_users(),
				get_servers()
			]);

			console.log(serversData)

			// Трансформируем users
			const transformedUsers = usersData.map(item => ({
				id: item.user.id,
				name: item.user.name,
				tel: item.user.tel,
				created_at: item.user.created_at,
				vpn_clients: item.vpn_clients || []
			}));

			setUsers(transformedUsers);
			setServers(serversData);
		} catch (error) {
			console.error('Error loading data:', error);
		} finally {
			setLoading(false);
		}
	};

   useEffect(() => {
      setTimeout(() => setParticles(true), 100);
      setTimeout(() => setVisible(true), 300);
   }, [users]);

   return (
      <div className="relative min-h-screen px-6 overflow-hidden bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950">
         {/* Background */}
         <div className="absolute inset-0 overflow-hidden pointer-events-none">
            <div className={`absolute top-1/4 -left-20 w-96 h-96 bg-blue-500/20 blur-3xl rounded-full transition-all duration-[2000ms] ${particles ? "opacity-100 scale-100" : "opacity-0 scale-50"}`} />
            <div className={`absolute bottom-1/4 -right-20 w-96 h-96 bg-purple-500/20 blur-3xl rounded-full transition-all duration-[2000ms] delay-300 ${particles ? "opacity-100 scale-100" : "opacity-0 scale-50"}`} />
            <div className="absolute inset-0 bg-[linear-gradient(rgba(148,163,184,0.05)_1px,transparent_1px),linear-gradient(90deg,rgba(148,163,184,0.05)_1px,transparent_1px)] bg-[size:50px_50px] [mask-image:radial-gradient(ellipse_80%_50%_at_50%_50%,black,transparent)]" />
         </div>

         <div className={`relative w-full transition-all duration-1000 ${visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}>
				<AdminDashboardServerStat/>
            <AdminDashboardUsers _users={users} _servers={servers} />
				<AdminDashboardServers _servers={servers} />
         </div>
      </div>
   );
}