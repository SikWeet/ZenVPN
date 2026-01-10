import { useState, useEffect } from 'react';
import { get_users, get_servers } from '../api/admin';
import { UserIcon, EditIcon, TrashIcon, ServerIcon, CloseIcon, SearchIcon } from './icons';


export default function AdminDashboardUsers({ _users, _servers }) {
	const [users, setUsers] = useState(_users || []);
	const [servers, setServers] = useState(_servers || []);
	const [searchTerm, setSearchTerm] = useState('');
	
	// Modals
	const [editModal, setEditModal] = useState(null);
	const [deleteModal, setDeleteModal] = useState(null);
	const [serverModal, setServerModal] = useState(null);
	
	// Form states
	const [editForm, setEditForm] = useState({ name: '', tel: '' });
	const [selectedServer, setSelectedServer] = useState('');

	// Обновляем users когда приходят новые данные
	useEffect(() => {
		if (_users) {
			setUsers(_users);
		}
	}, [_users]);

	useEffect(() => {
		if (_servers) {
			setServers(_servers);
		}
	}, [_servers]);

	const handleEdit = (user) => {
		setEditForm({ name: user.name, tel: user.tel });
		setEditModal(user);
	};

	const handleSaveEdit = async () => {
		try {
			await update_user(editModal.id, editForm);
			
			// Обновляем локально
			setUsers(users.map(u => 
				u.id === editModal.id ? { ...u, ...editForm } : u
			));
			
			setEditModal(null);
			alert('Пользователь обновлён');
		} catch (error) {
			console.error('Ошибка обновления:', error);
			alert('Ошибка обновления');
		}
	};

	const handleDelete = async () => {
		try {
			await delete_user(deleteModal.id);
			
			// Удаляем локально
			setUsers(users.filter(u => u.id !== deleteModal.id));
			
			setDeleteModal(null);
			alert('Пользователь удалён');
		} catch (error) {
			console.error('Ошибка удаления:', error);
			alert('Ошибка удаления');
		}
	};

	const handleAssignServer = async () => {
		if (!selectedServer) {
			alert('Выберите сервер');
			return;
		}

		try {
			await assign_server(serverModal.id, parseInt(selectedServer));
			
			// Обновляем локально
			setUsers(users.map(u => 
				u.id === serverModal.id 
					? { ...u, vpn_clients: [{ server_id: parseInt(selectedServer) }] }
					: u
			));
			
			setServerModal(null);
			setSelectedServer('');
			alert('Сервер назначен');
		} catch (error) {
			console.error('Ошибка назначения сервера:', error);
			alert('Ошибка назначения сервера');
		}
	};

	const getUserServer = (user) => {
		if (!user.vpn_clients || user.vpn_clients.length === 0) return null;
		const serverId = user.vpn_clients[0].server_id;
		return servers.find(s => s.id === serverId);
	};

	const filteredUsers = Array.isArray(users) 
		? users.filter(user => 
			user?.name?.toLowerCase().includes(searchTerm.toLowerCase()) ||
			user?.tel?.toLowerCase().includes(searchTerm.toLowerCase())
		)
		: [];

	return (
		<div className="min-h-screen p-8 bg-clip-padding backdrop-filter backdrop-blur-sm bg-opacity-10">
			<div className="max-w-6xl mx-auto">
					
					{/* Header */}
					<div className="mb-8">
						<h1 className="mb-2 text-3xl font-bold text-white">Управление пользователями</h1>
						<p className="text-slate-400">Всего пользователей: {users.length}</p>
					</div>

					{/* Search */}
					<div className="relative mb-6">
						<SearchIcon className="absolute w-5 h-5 transform -translate-y-1/2 left-4 top-1/2 text-slate-400" />
						<input
							type="text"
							placeholder="Поиск по имени или телефону..."
							value={searchTerm}
							onChange={(e) => setSearchTerm(e.target.value)}
							className="w-full py-3 pl-12 pr-4 text-white transition border rounded-xl bg-slate-900/40 border-slate-800/50 placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-blue-500/50"
						/>
					</div>

					{/* Users Grid */}
					<div className="grid gap-4 text-start md:grid-cols-2 lg:grid-cols-3">
						{filteredUsers.map((user) => {
							const userServer = getUserServer(user);
							
							return (
									<div
										key={user.id}
										className="p-6 transition-all border bg-slate-900/40 backdrop-blur-xl border-slate-800/50 rounded-2xl hover:border-blue-500/50"
									>
										{/* User Info */}
										<div className="flex items-start gap-4 mb-4">
											<div className="flex items-center justify-center flex-shrink-0 w-12 h-12 rounded-xl bg-blue-500/10">
													<UserIcon className="w-6 h-6 text-blue-400" />
											</div>
											<div className="flex-1 min-w-0">
													<h3 className="text-lg font-semibold text-white truncate">{user.name}</h3>
													<p className="text-sm text-slate-400">{user.tel}</p>
													<p className="text-xs text-slate-500">
														Создан: {new Date(user.created_at).toLocaleDateString('ru-RU')}
													</p>
											</div>
										</div>

										{/* Server Info */}
										<div className="p-3 mb-4 border rounded-lg bg-slate-800/30 border-slate-700/50">
											{userServer ? (
													<div className="flex items-center gap-2">
														<ServerIcon className="w-4 h-4 text-green-400" />
														<div>
															<p className="text-sm font-medium text-white">{userServer.name}</p>
															<p className="text-xs text-slate-400">{userServer.ip}</p>
														</div>
													</div>
											) : (
													<div className="flex items-center gap-2">
														<ServerIcon className="w-4 h-4 text-slate-500" />
														<p className="text-sm text-slate-500">Сервер не назначен</p>
													</div>
											)}
										</div>

										{/* Actions */}
										<div className="flex gap-2">
											<button
													onClick={() => setServerModal(user)}
													className="flex items-center justify-center flex-1 gap-2 px-3 py-2 text-sm font-medium text-white transition border rounded-lg bg-blue-600/20 border-blue-500/50 hover:bg-blue-600/30"
											>
													<ServerIcon className="w-4 h-4" />
													Сервер
											</button>
											<button
													onClick={() => handleEdit(user)}
													className="flex items-center justify-center gap-2 px-3 py-2 text-sm font-medium transition border rounded-lg text-slate-300 bg-slate-800/50 border-slate-700/50 hover:bg-slate-800"
											>
													<EditIcon className="w-4 h-4" />
											</button>
											<button
													onClick={() => setDeleteModal(user)}
													className="flex items-center justify-center gap-2 px-3 py-2 text-sm font-medium text-red-400 transition border rounded-lg bg-red-500/10 border-red-500/50 hover:bg-red-500/20"
											>
													<TrashIcon className="w-4 h-4" />
											</button>
										</div>
									</div>
							);
						})}
					</div>

					{filteredUsers.length === 0 && (
						<div className="py-12 text-center">
							<p className="text-slate-400">Пользователи не найдены</p>
						</div>
					)}

			</div>

			{/* Edit Modal */}
			{editModal && (
					<div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm">
						<div className="w-full max-w-md p-6 border bg-slate-900 border-slate-800 rounded-2xl">
							<div className="flex items-center justify-between mb-6">
									<h2 className="text-xl font-bold text-white">Редактировать пользователя</h2>
									<button
										onClick={() => setEditModal(null)}
										className="p-1 transition rounded-lg hover:bg-slate-800"
									>
										<CloseIcon className="w-5 h-5 text-slate-400" />
									</button>
							</div>

							<div className="space-y-4">
									<div>
										<label className="block mb-2 text-sm font-medium text-slate-300">
											Имя
										</label>
										<input
											type="text"
											value={editForm.name}
											onChange={(e) => setEditForm({ ...editForm, name: e.target.value })}
											className="w-full px-4 py-3 text-white transition border rounded-xl bg-slate-800/50 border-slate-700/50 placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-blue-500/50"
										/>
									</div>

									<div>
										<label className="block mb-2 text-sm font-medium text-slate-300">
											Телефон
										</label>
										<input
											type="text"
											value={editForm.tel}
											onChange={(e) => setEditForm({ ...editForm, tel: e.target.value })}
											className="w-full px-4 py-3 text-white transition border rounded-xl bg-slate-800/50 border-slate-700/50 placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-blue-500/50"
										/>
									</div>

									<div className="flex gap-3 pt-2">
										<button
											onClick={handleSaveEdit}
											className="flex-1 py-3 text-sm font-semibold text-white transition bg-blue-600 rounded-xl hover:bg-blue-500"
										>
											Сохранить
										</button>
										<button
											onClick={() => setEditModal(null)}
											className="flex-1 py-3 text-sm font-medium transition border rounded-xl text-slate-300 bg-slate-800/50 border-slate-700/50 hover:bg-slate-800"
										>
											Отмена
										</button>
									</div>
							</div>
						</div>
					</div>
			)}

			{/* Delete Modal */}
			{deleteModal && (
					<div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm">
						<div className="w-full max-w-md p-6 border bg-slate-900 border-slate-800 rounded-2xl">
							<h2 className="mb-4 text-xl font-bold text-white">Удалить пользователя?</h2>
							<p className="mb-6 text-slate-400">
									Вы уверены, что хотите удалить пользователя <span className="font-semibold text-white">{deleteModal.name}</span>? 
									Это действие нельзя отменить.
							</p>

							<div className="flex gap-3">
									<button
										onClick={handleDelete}
										className="flex-1 py-3 text-sm font-semibold text-white transition bg-red-600 rounded-xl hover:bg-red-500"
									>
										Удалить
									</button>
									<button
										onClick={() => setDeleteModal(null)}
										className="flex-1 py-3 text-sm font-medium transition border rounded-xl text-slate-300 bg-slate-800/50 border-slate-700/50 hover:bg-slate-800"
									>
										Отмена
									</button>
							</div>
						</div>
					</div>
			)}

			{/* Server Assignment Modal */}
			{serverModal && (
					<div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm">
						<div className="w-full max-w-md p-6 border bg-slate-900 border-slate-800 rounded-2xl">
							<div className="flex items-center justify-between mb-6">
									<h2 className="text-xl font-bold text-white">Назначить сервер</h2>
									<button
										onClick={() => {
											setServerModal(null);
											setSelectedServer('');
										}}
										className="p-1 transition rounded-lg hover:bg-slate-800"
									>
										<CloseIcon className="w-5 h-5 text-slate-400" />
									</button>
							</div>

							<p className="mb-4 text-sm text-slate-400">
									Пользователь: <span className="font-semibold text-white">{serverModal.name}</span>
							</p>

							<div className="mb-6 space-y-2">
								{console.log(servers)}
									{servers.map((server) => (
										<label
											key={server.id}
											className={`flex items-center gap-3 p-4 border rounded-xl cursor-pointer transition ${
													selectedServer === server.id.toString()
														? 'bg-blue-500/20 border-blue-500/50'
														: 'bg-slate-800/30 border-slate-700/50 hover:bg-slate-800/50'
											}`}
										>
											<input
													type="radio"
													name="server"
													value={server.id}
													checked={selectedServer === server.id.toString()}
													onChange={(e) => setSelectedServer(e.target.value)}
													className="w-4 h-4 text-blue-600"
											/>
											<div className="flex-1">
													<p className="text-sm font-medium text-white">{server.name}</p>
													<p className="text-xs text-slate-400">{server.ip}</p>
											</div>
										</label>
									))}
							</div>

							<div className="flex gap-3">
									<button
										onClick={handleAssignServer}
										className="flex-1 py-3 text-sm font-semibold text-white transition bg-blue-600 rounded-xl hover:bg-blue-500"
									>
										Назначить
									</button>
									<button
										onClick={() => {
											setServerModal(null);
											setSelectedServer('');
										}}
										className="flex-1 py-3 text-sm font-medium transition border rounded-xl text-slate-300 bg-slate-800/50 border-slate-700/50 hover:bg-slate-800"
									>
										Отмена
									</button>
							</div>
						</div>
					</div>
			)}
		</div>
	);
}