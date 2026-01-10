import { useState, useEffect } from 'react';
import { PlusIcon, EditIcon, TrashIcon, GlobeIcon, CloseIcon, SearchIcon } from './icons';
import { add_servers } from '../api/admin';


export default function AdminDashboardServers({ _servers }) {
	const [servers, setServers] = useState(_servers || []);
	const [searchTerm, setSearchTerm] = useState('');
	
	// Modals
	const [addModal, setAddModal] = useState(false);
	const [editModal, setEditModal] = useState(null);
	const [deleteModal, setDeleteModal] = useState(null);

	// Form states
	const [serverForm, setServerForm] = useState({
		name: '',
		country: '',
		city: '',
		ip: '',
		inbound_id: '',
		load: '0',
		status: 'online'
	});

	const resetForm = () => {
		setServerForm({
			name: '',
			country: '',
			city: '',
			ip: '',
			inbound_id: '',
			load: '0',
			status: 'online'
		});
	};

	useEffect(() => {
		setServers(_servers)
	}, [_servers])

	const handleAdd = () => {
		resetForm();
		setAddModal(true);
	};
	const handleSaveAdd = async () => {
		try {
			// Валидация
			if (!serverForm.name || !serverForm.country || !serverForm.city || !serverForm.ip || !serverForm.inbound_id) {
					alert('Заполните все обязательные поля');
					return;
			}

			await add_servers(serverForm)
			
			// Добавляем локально
			const newServer = {
					id: Math.max(...servers.map(s => s.id)) + 1,
					...serverForm,
					inbound_id: parseInt(serverForm.inbound_id),
					load: parseInt(serverForm.load),
					created_at: new Date().toISOString()
			};
			
			setServers([...servers, newServer]);
			setAddModal(false);
			resetForm();
			alert('Сервер добавлен');
		} catch (error) {
			console.error('Ошибка добавления:', error);
			alert('Ошибка добавления');
		}
	};

	const handleEdit = (server) => {
		setServerForm({
			name: server.name,
			country: server.country,
			city: server.city,
			ip: server.ip,
			inbound_id: server.inbound_id.toString(),
			load: server.load.toString(),
			status: server.status
		});
		setEditModal(server);
	};

	const handleSaveEdit = async () => {
		try {
			// await api.put(`/admin/servers/${editModal.id}`, serverForm);
			
			// Обновляем локально
			setServers(servers.map(s => 
					s.id === editModal.id 
						? {
							...s,
							...serverForm,
							inbound_id: parseInt(serverForm.inbound_id),
							load: parseInt(serverForm.load)
						}
						: s
			));
			
			setEditModal(null);
			resetForm();
			alert('Сервер обновлён');
		} catch (error) {
			console.error('Ошибка обновления:', error);
			alert('Ошибка обновления');
		}
	};

	const handleDelete = async () => {
		try {
			// await api.delete(`/admin/servers/${deleteModal.id}`);
			
			// Удаляем локально
			setServers(servers.filter(s => s.id !== deleteModal.id));
			
			setDeleteModal(null);
			alert('Сервер удалён');
		} catch (error) {
			console.error('Ошибка удаления:', error);
			alert('Ошибка удаления');
		}
	};

	const getStatusColor = (status) => {
		switch (status) {
			case 'online': return 'bg-green-400';
			case 'offline': return 'bg-red-400';
			case 'maintenance': return 'bg-yellow-400';
			default: return 'bg-gray-400';
		}
	};

	const getStatusText = (status) => {
		switch (status) {
			case 'online': return 'Онлайн';
			case 'offline': return 'Офлайн';
			case 'maintenance': return 'Обслуживание';
			default: return 'Неизвестно';
		}
	};

	const getLoadColor = (load) => {
		if (load < 50) return 'bg-green-500';
		if (load < 80) return 'bg-yellow-500';
		return 'bg-red-500';
	};

	const filteredServers = Array.isArray(servers)
		? servers.filter(server =>
			server?.name?.toLowerCase().includes(searchTerm.toLowerCase()) ||
			server?.country?.toLowerCase().includes(searchTerm.toLowerCase()) ||
			server?.city?.toLowerCase().includes(searchTerm.toLowerCase()) ||
			server?.ip?.includes(searchTerm)
		)
		: [];

	return (
		<div className="min-h-screen p-8 bg-clip-padding backdrop-filter backdrop-blur-sm bg-opacity-10">
			<div className="max-w-6xl mx-auto">
					
					{/* Header */}
					<div className="flex items-center justify-between mb-8">
						<div>
							<h1 className="mb-2 text-3xl font-bold text-white">Управление серверами</h1>
							<p className="text-slate-400">Всего серверов: {servers.length}</p>
						</div>
						<button
							onClick={handleAdd}
							className="flex items-center gap-2 px-6 py-3 text-sm font-semibold text-white transition bg-blue-600 rounded-xl hover:bg-blue-500"
						>
							<PlusIcon className="w-5 h-5" />
							Добавить сервер
						</button>
					</div>

					{/* Search */}
					<div className="relative mb-6">
						<SearchIcon className="absolute w-5 h-5 transform -translate-y-1/2 left-4 top-1/2 text-slate-400" />
						<input
							type="text"
							placeholder="Поиск по названию, стране, городу или IP..."
							value={searchTerm}
							onChange={(e) => setSearchTerm(e.target.value)}
							className="w-full py-3 pl-12 pr-4 text-white transition border rounded-xl bg-slate-900/40 border-slate-800/50 placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-blue-500/50"
						/>
					</div>

					{/* Servers Grid */}
					{filteredServers.length > 0 ? (
						<div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
							{filteredServers.map((server) => (
									<div
										key={server.id}
										className="p-6 transition-all border bg-slate-900/40 backdrop-blur-xl border-slate-800/50 rounded-2xl hover:border-blue-500/50"
									>
										{/* Server Header */}
										<div className="flex items-start gap-4 mb-4">
											<div className="flex items-center justify-center flex-shrink-0 w-12 h-12 rounded-xl bg-purple-500/10">
													<GlobeIcon className="w-6 h-6 text-purple-400" />
											</div>
											<div className="flex-1 min-w-0 text-start">
													<h3 className="text-lg font-semibold text-white truncate">{server.name}</h3>
													<p className="text-sm text-slate-400">{server.ip}</p>
													<div className="flex items-center gap-2 mt-1">
														<div className={`w-2 h-2 rounded-full ${getStatusColor(server.status)}`}></div>
														<span className="text-xs text-slate-500">{getStatusText(server.status)}</span>
													</div>
											</div>
										</div>

										{/* Server Stats */}
										<div className="grid grid-cols-2 gap-3 mb-4">
											<div className="p-3 border rounded-lg bg-slate-800/30 border-slate-700/50">
												<p className="mb-1 text-xs text-slate-500">Пинг</p>
												<p className="text-sm font-medium text-white">
													...
												</p>
											</div>
											<div className="p-3 border rounded-lg bg-slate-800/30 border-slate-700/50">
												<p className="mb-1 text-xs text-slate-500">Пользователей</p>
												<p className="text-sm font-medium text-white">...</p>
											</div>
										</div>

										{/* Load Bar */}
										<div className="mb-4">
											<div className="flex items-center justify-between mb-2">
													<p className="text-xs text-slate-500">Нагрузка</p>
													<p className="text-xs text-slate-400">{server.load}%</p>
											</div>
											<div className="w-full h-2 overflow-hidden rounded-full bg-slate-800">
													<div
														className={`h-full transition-all ${getLoadColor(server.load)}`}
														style={{ width: `${server.load}%` }}
													/>
											</div>
										</div>

										{/* Actions */}
										<div className="flex gap-2">
											<button
													onClick={() => handleEdit(server)}
													className="flex items-center justify-center flex-1 gap-2 px-3 py-2 text-sm font-medium transition border rounded-lg text-slate-300 bg-slate-800/50 border-slate-700/50 hover:bg-slate-800"
											>
													<EditIcon className="w-4 h-4" />
													Изменить
											</button>
											<button
													onClick={() => setDeleteModal(server)}
													className="flex items-center justify-center gap-2 px-3 py-2 text-sm font-medium text-red-400 transition border rounded-lg bg-red-500/10 border-red-500/50 hover:bg-red-500/20"
											>
													<TrashIcon className="w-4 h-4" />
											</button>
										</div>
									</div>
							))}
						</div>
					) : (
						<div className="py-12 text-center">
							<p className="text-lg text-slate-400">
									{searchTerm ? 'Серверы не найдены' : 'Нет серверов в системе'}
							</p>
						</div>
					)}

			</div>

			{/* Add/Edit Modal */}
			{(addModal || editModal) && (
					<div className="fixed inset-0 z-50 flex items-center justify-center p-4 overflow-y-auto bg-black/50 backdrop-blur-sm">
						<div className="w-full max-w-2xl p-6 my-8 border bg-slate-900 border-slate-800 rounded-2xl">
							<div className="flex items-center justify-between mb-6">
									<h2 className="text-xl font-bold text-white">
										{addModal ? 'Добавить сервер' : 'Редактировать сервер'}
									</h2>
									<button
										onClick={() => {
											setAddModal(false);
											setEditModal(null);
											resetForm();
										}}
										className="p-1 transition rounded-lg hover:bg-slate-800"
									>
										<CloseIcon className="w-5 h-5 text-slate-400" />
									</button>
							</div>

							<div className="grid grid-cols-2 gap-4">
									<div className="col-span-2">
										<label className="block mb-2 text-sm font-medium text-slate-300">
											Название <span className="text-red-400">*</span>
										</label>
										<input
											type="text"
											placeholder="NL • Amsterdam"
											value={serverForm.name}
											onChange={(e) => setServerForm({ ...serverForm, name: e.target.value })}
											className="w-full px-4 py-3 text-white transition border rounded-xl bg-slate-800/50 border-slate-700/50 placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-blue-500/50"
										/>
									</div>

									<div>
										<label className="block mb-2 text-sm font-medium text-slate-300">
											Страна <span className="text-red-400">*</span>
										</label>
										<input
											type="text"
											placeholder="Netherlands"
											value={serverForm.country}
											onChange={(e) => setServerForm({ ...serverForm, country: e.target.value })}
											className="w-full px-4 py-3 text-white transition border rounded-xl bg-slate-800/50 border-slate-700/50 placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-blue-500/50"
										/>
									</div>

									<div>
										<label className="block mb-2 text-sm font-medium text-slate-300">
											Город <span className="text-red-400">*</span>
										</label>
										<input
											type="text"
											placeholder="Amsterdam"
											value={serverForm.city}
											onChange={(e) => setServerForm({ ...serverForm, city: e.target.value })}
											className="w-full px-4 py-3 text-white transition border rounded-xl bg-slate-800/50 border-slate-700/50 placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-blue-500/50"
										/>
									</div>

									<div>
										<label className="block mb-2 text-sm font-medium text-slate-300">
											IP адрес <span className="text-red-400">*</span>
										</label>
										<input
											type="text"
											placeholder="192.109.206.253"
											value={serverForm.ip}
											onChange={(e) => setServerForm({ ...serverForm, ip: e.target.value })}
											className="w-full px-4 py-3 text-white transition border rounded-xl bg-slate-800/50 border-slate-700/50 placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-blue-500/50"
										/>
									</div>

									<div>
										<label className="block mb-2 text-sm font-medium text-slate-300">
											Inbound ID <span className="text-red-400">*</span>
										</label>
										<input
											type="number"
											placeholder="1"
											value={serverForm.inbound_id}
											onChange={(e) => setServerForm({ ...serverForm, inbound_id: e.target.value })}
											className="w-full px-4 py-3 text-white transition border rounded-xl bg-slate-800/50 border-slate-700/50 placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-blue-500/50"
										/>
									</div>

									<div>
										<label className="block mb-2 text-sm font-medium text-slate-300">
											Нагрузка (%)
										</label>
										<input
											type="number"
											min="0"
											max="100"
											placeholder="0"
											value={serverForm.load}
											onChange={(e) => setServerForm({ ...serverForm, load: e.target.value })}
											className="w-full px-4 py-3 text-white transition border rounded-xl bg-slate-800/50 border-slate-700/50 placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-blue-500/50"
										/>
									</div>

									<div>
										<label className="block mb-2 text-sm font-medium text-slate-300">
											Статус
										</label>
										<select
											value={serverForm.status}
											onChange={(e) => setServerForm({ ...serverForm, status: e.target.value })}
											className="w-full px-4 py-3 text-white transition border rounded-xl bg-slate-800/50 border-slate-700/50 focus:outline-none focus:ring-2 focus:ring-blue-500/50"
										>
											<option value="online">Онлайн</option>
											<option value="offline">Офлайн</option>
											<option value="maintenance">Обслуживание</option>
										</select>
									</div>
							</div>

							<div className="flex gap-3 pt-6">
									<button
										onClick={addModal ? handleSaveAdd : handleSaveEdit}
										className="flex-1 py-3 text-sm font-semibold text-white transition bg-blue-600 rounded-xl hover:bg-blue-500"
									>
										{addModal ? 'Добавить' : 'Сохранить'}
									</button>
									<button
										onClick={() => {
											setAddModal(false);
											setEditModal(null);
											resetForm();
										}}
										className="flex-1 py-3 text-sm font-medium transition border rounded-xl text-slate-300 bg-slate-800/50 border-slate-700/50 hover:bg-slate-800"
									>
										Отмена
									</button>
							</div>
						</div>
					</div>
			)}

			{/* Delete Modal */}
			{deleteModal && (
					<div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm">
						<div className="w-full max-w-md p-6 border bg-slate-900 border-slate-800 rounded-2xl">
							<h2 className="mb-4 text-xl font-bold text-white">Удалить сервер?</h2>
							<p className="mb-6 text-slate-400">
									Вы уверены, что хотите удалить сервер <span className="font-semibold text-white">{deleteModal.name}</span>?
									Все пользователи, использующие этот сервер, потеряют доступ.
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
		</div>
	);
}