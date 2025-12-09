import React, { useState } from 'react';
import { Film, Users, Calendar, Ticket, DollarSign, Newspaper, MapPin, Monitor, Settings, Home, Menu, X } from 'lucide-react';

interface User {
  id: number;
  first_name: string;
  last_name: string;
  email: string;
  phone: string;
  address: string;
  status: string;
}

interface Movie {
  id: number;
  title: string;
  author: string;
  type: string;
  duration: number;
  release_date: string;
}

interface Theater {
  id: number;
  name: string;
  location: string;
  phone: string;
}

interface Booking {
  id: number;
  user_id: number;
  showtime_id: number;
  total_seat: number;
  total_price_movie: number;
  status: string;
  created_at: string;
}

interface News {
  id: number;
  title: string;
  created_at: string;
}

interface Data {
  users: User[];
  movies: Movie[];
  theaters: Theater[];
  bookings: Booking[];
  news: News[];
}

interface MenuItem {
  id: string;
  label: string;
  icon: any;
}

const formatCurrency = (amount: number): string => {
  return new Intl.NumberFormat('vi-VN', { style: 'currency', currency: 'VND' }).format(amount);
};

const formatDate = (dateString: string): string => {
  return new Date(dateString).toLocaleDateString('vi-VN');
};

const DashboardView: React.FC<{ data: Data }> = ({ data }) => (
  <div className="space-y-6">
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
      <div className="bg-gradient-to-br from-blue-500 to-blue-600 rounded-lg p-6 text-white">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-blue-100 text-sm">Tổng Phim</p>
            <p className="text-3xl font-bold mt-2">{data.movies.length}</p>
          </div>
          <Film className="w-12 h-12 text-blue-200" />
        </div>
      </div>
      
      <div className="bg-gradient-to-br from-green-500 to-green-600 rounded-lg p-6 text-white">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-green-100 text-sm">Người Dùng</p>
            <p className="text-3xl font-bold mt-2">{data.users.length}</p>
          </div>
          <Users className="w-12 h-12 text-green-200" />
        </div>
      </div>
      
      <div className="bg-gradient-to-br from-purple-500 to-purple-600 rounded-lg p-6 text-white">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-purple-100 text-sm">Đặt Vé</p>
            <p className="text-3xl font-bold mt-2">{data.bookings.length}</p>
          </div>
          <Ticket className="w-12 h-12 text-purple-200" />
        </div>
      </div>
      
      <div className="bg-gradient-to-br from-orange-500 to-orange-600 rounded-lg p-6 text-white">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-orange-100 text-sm">Rạp Chiếu</p>
            <p className="text-3xl font-bold mt-2">{data.theaters.length}</p>
          </div>
          <MapPin className="w-12 h-12 text-orange-200" />
        </div>
      </div>
    </div>

    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
      <div className="bg-white rounded-lg shadow-md p-6">
        <h3 className="text-lg font-semibold mb-4 flex items-center">
          <Ticket className="w-5 h-5 mr-2 text-purple-600" />
          Đặt Vé Gần Đây
        </h3>
        <div className="space-y-3">
          {data.bookings.map((booking: Booking) => (
            <div key={booking.id} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
              <div>
                <p className="font-medium">Booking #{booking.id}</p>
                <p className="text-sm text-gray-600">{booking.total_seat} ghế - {formatCurrency(booking.total_price_movie)}</p>
              </div>
              <span className={`px-3 py-1 rounded-full text-xs font-semibold ${
                booking.status === 'COMPLETED' ? 'bg-green-100 text-green-800' :
                booking.status === 'PENDING' ? 'bg-yellow-100 text-yellow-800' :
                'bg-red-100 text-red-800'
              }`}>
                {booking.status}
              </span>
            </div>
          ))}
        </div>
      </div>

      <div className="bg-white rounded-lg shadow-md p-6">
        <h3 className="text-lg font-semibold mb-4 flex items-center">
          <Newspaper className="w-5 h-5 mr-2 text-blue-600" />
          Tin Tức Mới Nhất
        </h3>
        <div className="space-y-3">
          {data.news.map((item: News) => (
            <div key={item.id} className="p-3 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors">
              <p className="font-medium text-sm">{item.title}</p>
              <p className="text-xs text-gray-500 mt-1">{formatDate(item.created_at)}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  </div>
);

const MoviesView: React.FC<{ data: Data }> = ({ data }) => (
  <div className="bg-white rounded-lg shadow-md overflow-hidden">
    <div className="p-6 border-b border-gray-200">
      <h2 className="text-xl font-bold flex items-center">
        <Film className="w-6 h-6 mr-2 text-blue-600" />
        Danh Sách Phim
      </h2>
    </div>
    <div className="overflow-x-auto">
      <table className="w-full">
        <thead className="bg-gray-50">
          <tr>
            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">ID</th>
            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Tên Phim</th>
            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Đạo Diễn</th>
            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Loại</th>
            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Thời Lượng</th>
            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Ngày Ra Mắt</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-gray-200">
          {data.movies.map((movie: Movie) => (
            <tr key={movie.id} className="hover:bg-gray-50">
              <td className="px-6 py-4 text-sm">{movie.id}</td>
              <td className="px-6 py-4 text-sm font-medium">{movie.title}</td>
              <td className="px-6 py-4 text-sm text-gray-600">{movie.author}</td>
              <td className="px-6 py-4 text-sm">
                <span className="px-2 py-1 bg-blue-100 text-blue-800 rounded-full text-xs font-semibold">
                  {movie.type}
                </span>
              </td>
              <td className="px-6 py-4 text-sm text-gray-600">{movie.duration} phút</td>
              <td className="px-6 py-4 text-sm text-gray-600">{formatDate(movie.release_date)}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  </div>
);

const UsersView: React.FC<{ data: Data }> = ({ data }) => (
  <div className="bg-white rounded-lg shadow-md overflow-hidden">
    <div className="p-6 border-b border-gray-200">
      <h2 className="text-xl font-bold flex items-center">
        <Users className="w-6 h-6 mr-2 text-green-600" />
        Danh Sách Người Dùng
      </h2>
    </div>
    <div className="overflow-x-auto">
      <table className="w-full">
        <thead className="bg-gray-50">
          <tr>
            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">ID</th>
            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Họ Tên</th>
            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Email</th>
            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Điện Thoại</th>
            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Địa Chỉ</th>
            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Trạng Thái</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-gray-200">
          {data.users.map((user: User) => (
            <tr key={user.id} className="hover:bg-gray-50">
              <td className="px-6 py-4 text-sm">{user.id}</td>
              <td className="px-6 py-4 text-sm font-medium">{user.first_name} {user.last_name}</td>
              <td className="px-6 py-4 text-sm text-gray-600">{user.email}</td>
              <td className="px-6 py-4 text-sm text-gray-600">{user.phone}</td>
              <td className="px-6 py-4 text-sm text-gray-600">{user.address}</td>
              <td className="px-6 py-4 text-sm">
                <span className={`px-2 py-1 rounded-full text-xs font-semibold ${
                  user.status === 'ACTIVE' ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'
                }`}>
                  {user.status}
                </span>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  </div>
);

const TheatersView: React.FC<{ data: Data }> = ({ data }) => (
  <div className="bg-white rounded-lg shadow-md overflow-hidden">
    <div className="p-6 border-b border-gray-200">
      <h2 className="text-xl font-bold flex items-center">
        <MapPin className="w-6 h-6 mr-2 text-orange-600" />
        Danh Sách Rạp Chiếu
      </h2>
    </div>
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 p-6">
      {data.theaters.map((theater: Theater) => (
        <div key={theater.id} className="border border-gray-200 rounded-lg p-6 hover:shadow-lg transition-shadow">
          <div className="flex items-start justify-between mb-4">
            <h3 className="text-lg font-semibold text-gray-900">{theater.name}</h3>
            <MapPin className="w-5 h-5 text-orange-600" />
          </div>
          <div className="space-y-2 text-sm text-gray-600">
            <p className="flex items-start">
              <span className="font-medium mr-2">Địa chỉ:</span>
              <span>{theater.location}</span>
            </p>
            <p>
              <span className="font-medium">Điện thoại:</span> {theater.phone}
            </p>
          </div>
        </div>
      ))}
    </div>
  </div>
);

const BookingsView: React.FC<{ data: Data }> = ({ data }) => (
  <div className="bg-white rounded-lg shadow-md overflow-hidden">
    <div className="p-6 border-b border-gray-200">
      <h2 className="text-xl font-bold flex items-center">
        <Ticket className="w-6 h-6 mr-2 text-purple-600" />
        Danh Sách Đặt Vé
      </h2>
    </div>
    <div className="overflow-x-auto">
      <table className="w-full">
        <thead className="bg-gray-50">
          <tr>
            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Mã Booking</th>
            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">User ID</th>
            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Số Ghế</th>
            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Tổng Tiền</th>
            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Trạng Thái</th>
            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Ngày Đặt</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-gray-200">
          {data.bookings.map((booking: Booking) => (
            <tr key={booking.id} className="hover:bg-gray-50">
              <td className="px-6 py-4 text-sm font-medium">#{booking.id}</td>
              <td className="px-6 py-4 text-sm text-gray-600">User {booking.user_id}</td>
              <td className="px-6 py-4 text-sm text-gray-600">{booking.total_seat}</td>
              <td className="px-6 py-4 text-sm font-medium text-gray-900">
                {formatCurrency(booking.total_price_movie)}
              </td>
              <td className="px-6 py-4 text-sm">
                <span className={`px-3 py-1 rounded-full text-xs font-semibold ${
                  booking.status === 'COMPLETED' ? 'bg-green-100 text-green-800' :
                  booking.status === 'PENDING' ? 'bg-yellow-100 text-yellow-800' :
                  'bg-red-100 text-red-800'
                }`}>
                  {booking.status}
                </span>
              </td>
              <td className="px-6 py-4 text-sm text-gray-600">{formatDate(booking.created_at)}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  </div>
);

const NewsView: React.FC<{ data: Data }> = ({ data }) => (
  <div className="bg-white rounded-lg shadow-md overflow-hidden">
    <div className="p-6 border-b border-gray-200">
      <h2 className="text-xl font-bold flex items-center">
        <Newspaper className="w-6 h-6 mr-2 text-blue-600" />
        Tin Tức & Khuyến Mãi
      </h2>
    </div>
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 p-6">
      {data.news.map((item: News) => (
        <div key={item.id} className="border border-gray-200 rounded-lg overflow-hidden hover:shadow-lg transition-shadow">
          <div className="h-40 bg-gradient-to-br from-blue-400 to-purple-500"></div>
          <div className="p-4">
            <h3 className="font-semibold text-gray-900 mb-2">{item.title}</h3>
            <p className="text-xs text-gray-500">{formatDate(item.created_at)}</p>
          </div>
        </div>
      ))}
    </div>
  </div>
);

export const ManagerAdmin: React.FC = () => {
  const [activeTab, setActiveTab] = useState<string>('dashboard');
  const [sidebarOpen, setSidebarOpen] = useState<boolean>(true);

  const data: Data = {
    users: [
      { id: 1, first_name: "Nguyễn Văn", last_name: "An", email: "nguyenvanan@gmail.com", phone: "0901234567", address: "123 Nguyễn Huệ, Q.1, TP.HCM", status: "ACTIVE" },
      { id: 2, first_name: "Trần Thị", last_name: "Bình", email: "tranthibinh@gmail.com", phone: "0912345678", address: "456 Lê Lợi, Q.3, TP.HCM", status: "ACTIVE" },
      { id: 3, first_name: "Lê Minh", last_name: "Cường", email: "leminhcuong@gmail.com", phone: "0923456789", address: "789 Trần Hưng Đạo, Q.5, TP.HCM", status: "BLOCKED" }
    ],
    movies: [
      { id: 1, title: "Avatar: The Way of Water", author: "James Cameron", type: "3D", duration: 192, release_date: "2024-12-16" },
      { id: 2, title: "Oppenheimer", author: "Christopher Nolan", type: "2D", duration: 180, release_date: "2024-07-21" },
      { id: 3, title: "Mai", author: "Trấn Thành", type: "2D", duration: 131, release_date: "2024-02-10" }
    ],
    theaters: [
      { id: 1, name: "CGV Vincom Center", location: "72 Lê Thánh Tôn, Quận 1, TP.HCM", phone: "0281234567" },
      { id: 2, name: "Lotte Cinema Diamond Plaza", location: "34 Lê Duẩn, Quận 1, TP.HCM", phone: "0282345678" },
      { id: 3, name: "Galaxy Cinema Nguyễn Du", location: "116 Nguyễn Du, Quận 1, TP.HCM", phone: "0283456789" }
    ],
    bookings: [
      { id: 1, user_id: 1, showtime_id: 1, total_seat: 2, total_price_movie: 200000, status: "COMPLETED", created_at: "2024-12-08T10:30:00Z" },
      { id: 2, user_id: 2, showtime_id: 2, total_seat: 3, total_price_movie: 450000, status: "PENDING", created_at: "2024-12-08T14:15:00Z" },
      { id: 3, user_id: 1, showtime_id: 3, total_seat: 1, total_price_movie: 90000, status: "CANCELED", created_at: "2024-12-07T16:45:00Z" }
    ],
    news: [
      { id: 1, title: "Khuyến mãi giảm 50% vé xem phim vào thứ 3", created_at: "2024-11-20T08:00:00Z" },
      { id: 2, title: "Ra mắt phòng chiếu IMAX mới tại CGV Vincom", created_at: "2024-11-15T09:00:00Z" },
      { id: 3, title: "Lịch chiếu phim Tết Nguyên Đán 2025", created_at: "2024-12-01T07:00:00Z" }
    ]
  };

  const menuItems: MenuItem[] = [
    { id: 'dashboard', label: 'Tổng Quan', icon: Home },
    { id: 'movies', label: 'Phim', icon: Film },
    { id: 'users', label: 'Người Dùng', icon: Users },
    { id: 'theaters', label: 'Rạp Chiếu', icon: MapPin },
    { id: 'bookings', label: 'Đặt Vé', icon: Ticket },
    { id: 'news', label: 'Tin Tức', icon: Newspaper },
  ];

  return (
    <div className="flex h-screen bg-gray-100">
      {/* Sidebar */}
      <div className={`${sidebarOpen ? 'w-64' : 'w-20'} bg-gradient-to-b from-gray-800 to-gray-900 text-white transition-all duration-300 flex flex-col`}>
        <div className="p-6 flex items-center justify-between border-b border-gray-700">
          {sidebarOpen && <h1 className="text-xl font-bold">Cinema Admin</h1>}
          <button onClick={() => setSidebarOpen(!sidebarOpen)} className="p-2 hover:bg-gray-700 rounded-lg">
            {sidebarOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
        
        <nav className="flex-1 p-4 space-y-2">
          {menuItems.map((item: MenuItem) => {
            const Icon = item.icon;
            return (
              <button
                key={item.id}
                onClick={() => setActiveTab(item.id)}
                className={`w-full flex items-center ${sidebarOpen ? 'justify-start' : 'justify-center'} px-4 py-3 rounded-lg transition-colors ${
                  activeTab === item.id 
                    ? 'bg-blue-600 text-white' 
                    : 'text-gray-300 hover:bg-gray-700'
                }`}
              >
                <Icon className="w-5 h-5" />
                {sidebarOpen && <span className="ml-3">{item.label}</span>}
              </button>
            );
          })}
        </nav>
      </div>

      {/* Main Content */}
      <div className="flex-1 overflow-auto">
        <div className="bg-white shadow-sm border-b border-gray-200 p-6">
          <h1 className="text-2xl font-bold text-gray-900">
            {menuItems.find((item: MenuItem) => item.id === activeTab)?.label}
          </h1>
        </div>
        
        <div className="p-6">
          {activeTab === 'dashboard' && <DashboardView data={data} />}
          {activeTab === 'movies' && <MoviesView data={data} />}
          {activeTab === 'users' && <UsersView data={data} />}
          {activeTab === 'theaters' && <TheatersView data={data} />}
          {activeTab === 'bookings' && <BookingsView data={data} />}
          {activeTab === 'news' && <NewsView data={data} />}
        </div>
      </div>
    </div>
  );
};

// export default ManagerAdmin;