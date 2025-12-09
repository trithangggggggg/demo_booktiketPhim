import React, { useState } from "react";
import { Film, Search, Menu, X, Star, Clock, Calendar } from "lucide-react";
import Banner from '../../image/banner.jpg' 
import Cuoixuyenbiengioi from '../../image/cuoixuyenbiengioi.png' 
import Doibanhocyeu from '../../image/doibanhocyeu.png' 
import Hocvienanhhung from '../../image/hocvienanhhung.png' 
import Matmaquydo from '../../image/matmaquydo.png' 


// Types
interface Movie {
  id: number;
  title: string;
  rating: number;
  year: number;
  image: any;
}

interface BookingState {
  selectedMovie: Movie | null;
  selectedTime: string | null;
  selectedSeats: string[];
}

// Mock Data
const moviesData = {
  trending: [
    {
      id: 1,
      title: "The Last Kingdom",
      rating: 8.5,
      year: 2023,
      image: Banner,
    },
    {
      id: 2,
      title: "Cười xuyên biên giới",
      rating: 9.0,
      year: 2023,
      image: Cuoixuyenbiengioi,
    },
    {
      id: 3,
      title: "Đôi Bạn Học Yêu ",
      rating: 8.8,
      year: 2023,
      image: Doibanhocyeu,
    },
    {
      id: 4,
      title: "Học Viện Anh Hùng",
      rating: 8.3,
      year: 2023,
      image: Hocvienanhhung,
    },
    {
      id: 5,
      title: "Mật Mã Quỷ Đỏ",
      rating: 8.7,
      year: 2023,
      image: Matmaquydo,
    },
    {
      id: 6,
      title: "Midnight Run",
      rating: 8.4,
      year: 2023,
      image:
        "https://images.unsplash.com/photo-1489599849927-2ee91cede3ba?w=400&h=600&fit=crop",
    },
  ],
  popular: [
    {
      id: 7,
      title: "Ocean's Mystery",
      rating: 8.9,
      year: 2023,
      image:
        "https://images.unsplash.com/photo-1518676590629-3dcbd9c5a5c9?w=400&h=600&fit=crop",
    },
    {
      id: 8,
      title: "Mountain Peak",
      rating: 8.6,
      year: 2023,
      image:
        "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=400&h=600&fit=crop",
    },
    {
      id: 9,
      title: "City Lights",
      rating: 8.2,
      year: 2023,
      image:
        "https://images.unsplash.com/photo-1514565131-fce0801e5785?w=400&h=600&fit=crop",
    },
    {
      id: 10,
      title: "Desert Storm",
      rating: 8.5,
      year: 2023,
      image:
        "https://images.unsplash.com/photo-1509023464722-18d996393ca8?w=400&h=600&fit=crop",
    },
    {
      id: 11,
      title: "Forest Tales",
      rating: 8.7,
      year: 2023,
      image:
        "https://images.unsplash.com/photo-1511576661531-b34d7da5d0bb?w=400&h=600&fit=crop",
    },
    {
      id: 12,
      title: "Space Odyssey",
      rating: 9.1,
      year: 2023,
      image:
        "https://images.unsplash.com/photo-1446776653964-20c1d3a81b06?w=400&h=600&fit=crop",
    },
  ],
  topRated: [
    {
      id: 13,
      title: "The Masterpiece",
      rating: 9.5,
      year: 2022,
      image:
        "https://images.unsplash.com/photo-1524985069026-dd778a71c7b4?w=400&h=600&fit=crop",
    },
    {
      id: 14,
      title: "Epic Journey",
      rating: 9.3,
      year: 2022,
      image:
        "https://images.unsplash.com/photo-1501594907352-04cda38ebc29?w=400&h=600&fit=crop",
    },
    {
      id: 15,
      title: "Golden Era",
      rating: 9.2,
      year: 2022,
      image:
        "https://images.unsplash.com/photo-1533929736458-ca588d08c8be?w=400&h=600&fit=crop",
    },
    {
      id: 16,
      title: "Legacy",
      rating: 9.4,
      year: 2022,
      image:
        "https://images.unsplash.com/photo-1475274047050-1d0c0975c63e?w=400&h=600&fit=crop",
    },
    {
      id: 17,
      title: "Timeless",
      rating: 9.6,
      year: 2022,
      image:
        "https://images.unsplash.com/photo-1518709268805-4e9042af9f23?w=400&h=600&fit=crop",
    },
    {
      id: 18,
      title: "Eternal",
      rating: 9.3,
      year: 2022,
      image:
        "https://images.unsplash.com/photo-1470071459604-3b5ec3a7fe05?w=400&h=600&fit=crop",
    },
  ],
};

const bookedSeatsData = ["C5", "C6", "D7", "E8", "F5", "F6", "G9", "H10"];

// Seat Selection Modal Component
const SeatSelectionModal: React.FC<{
  movie: Movie;
  onClose: () => void;
  booking: BookingState;
  setBooking: React.Dispatch<React.SetStateAction<BookingState>>;
}> = ({ movie, onClose, booking, setBooking }) => {
  const showtimes = ["10:00", "13:30", "16:00", "18:30", "21:00", "23:30"];
  const rows = ["A", "B", "C", "D", "E", "F", "G", "H", "I", "J"];
  const seatsPerRow = 12;

  const getSeatType = (
    row: string,
    seatNum: number
  ): "couple" | "vip" | "standard" => {
    if (row === "I" || row === "J") return "couple";
    if (
      (row === "D" || row === "E" || row === "F" || row === "G") &&
      seatNum >= 4 &&
      seatNum <= 9
    )
      return "vip";
    return "standard";
  };

  const getSeatPrice = (type: string): number => {
    switch (type) {
      case "vip":
        return 150000;
      case "couple":
        return 250000;
      default:
        return 80000;
    }
  };

  const handleSeatClick = (seatId: string) => {
    if (bookedSeatsData.includes(seatId)) return;
    setBooking((prev) => ({
      ...prev,
      selectedSeats: prev.selectedSeats.includes(seatId)
        ? prev.selectedSeats.filter((s) => s !== seatId)
        : [...prev.selectedSeats, seatId],
    }));
  };

  const totalPrice = booking.selectedSeats.reduce((total, seatId) => {
    const row = seatId[0];
    const seatNum = parseInt(seatId.slice(1));
    const type = getSeatType(row, seatNum);
    return total + getSeatPrice(type);
  }, 0);

  const handleConfirmBooking = () => {
    if (booking.selectedSeats.length === 0 || !booking.selectedTime) {
      alert("Vui lòng chọn khung giờ và ghế ngồi!");
      return;
    }
    alert(
      `Đặt vé thành công!\nPhim: ${movie.title}\nGiờ chiếu: ${
        booking.selectedTime
      }\nGhế: ${booking.selectedSeats.join(
        ", "
      )}\nTổng tiền: ${totalPrice.toLocaleString("vi-VN")}đ`
    );
    setBooking({ selectedMovie: null, selectedTime: null, selectedSeats: [] });
    onClose();
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-80 z-50 flex items-center justify-center p-4 overflow-y-auto">
      <div className="bg-gray-900 rounded-lg max-w-5xl w-full my-8">
        <div className="p-6 border-b border-gray-800 flex justify-between items-start">
          <div>
            <h2 className="text-2xl font-bold text-white mb-2">
              {movie.title}
            </h2>
            <div className="flex items-center gap-4 text-gray-400">
              <span className="flex items-center gap-1">
                <Calendar className="w-4 h-4" />
                {movie.year}
              </span>
              <span className="flex items-center gap-1">
                <Star className="w-4 h-4 fill-yellow-500 text-yellow-500" />
                {movie.rating}
              </span>
            </div>
          </div>
          <button onClick={onClose} className="text-gray-400 hover:text-white">
            <X className="w-6 h-6" />
          </button>
        </div>

        <div className="p-6">
          <h3 className="text-lg font-semibold text-white mb-4 flex items-center gap-2">
            <Clock className="w-5 h-5" />
            Chọn khung giờ chiếu
          </h3>
          <div className="grid grid-cols-3 md:grid-cols-6 gap-3 mb-8">
            {showtimes.map((time) => (
              <button
                key={time}
                onClick={() =>
                  setBooking((prev) => ({ ...prev, selectedTime: time }))
                }
                className={`py-3 px-4 rounded-lg font-semibold transition ${
                  booking.selectedTime === time
                    ? "bg-red-600 text-white"
                    : "bg-gray-800 text-gray-300 hover:bg-gray-700"
                }`}
              >
                {time}
              </button>
            ))}
          </div>

          <div className="mb-6">
            <div className="bg-gray-800 py-2 text-center text-white font-semibold mb-6 rounded">
              Màn hình
            </div>

            <div className="flex justify-center gap-6 mb-6 text-sm">
              <div className="flex items-center gap-2">
                <div className="w-6 h-6 bg-gray-700 rounded"></div>
                <span className="text-gray-300">Ghế thường (80k)</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-6 h-6 bg-purple-600 rounded"></div>
                <span className="text-gray-300">Ghế VIP (150k)</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-6 h-6 bg-red-600 rounded"></div>
                <span className="text-gray-300">Ghế đôi (250k)</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-6 h-6 bg-gray-500 rounded"></div>
                <span className="text-gray-300">Đã đặt</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-6 h-6 bg-green-600 rounded"></div>
                <span className="text-gray-300">Đang chọn</span>
              </div>
            </div>

            <div className="overflow-x-auto">
              <div className="min-w-max mx-auto">
                {rows.map((row) => (
                  <div
                    key={row}
                    className="flex items-center justify-center gap-2 mb-2"
                  >
                    <span className="text-gray-400 font-semibold w-6 text-center">
                      {row}
                    </span>
                    {Array.from({ length: seatsPerRow }, (_, i) => i + 1).map(
                      (seatNum) => {
                        const seatId = `${row}${seatNum}`;
                        const seatType = getSeatType(row, seatNum);
                        const isBooked = bookedSeatsData.includes(seatId);
                        const isSelected =
                          booking.selectedSeats.includes(seatId);

                        let seatColor = "bg-gray-700 hover:bg-gray-600";
                        if (seatType === "vip")
                          seatColor = "bg-purple-600 hover:bg-purple-500";
                        if (seatType === "couple")
                          seatColor = "bg-red-600 hover:bg-red-500";
                        if (isBooked)
                          seatColor = "bg-gray-500 cursor-not-allowed";
                        if (isSelected)
                          seatColor = "bg-green-600 hover:bg-green-500";

                        return (
                          <button
                            key={seatId}
                            onClick={() => handleSeatClick(seatId)}
                            disabled={isBooked}
                            className={`w-10 h-10 rounded-lg font-semibold text-xs transition ${seatColor} ${
                              isBooked ? "" : "cursor-pointer"
                            }`}
                            title={`${seatId} - ${
                              seatType === "vip"
                                ? "VIP"
                                : seatType === "couple"
                                ? "Đôi"
                                : "Thường"
                            }`}
                          >
                            {seatNum}
                          </button>
                        );
                      }
                    )}
                    <span className="text-gray-400 font-semibold w-6 text-center">
                      {row}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="border-t border-gray-800 pt-6">
            <div className="flex flex-col md:flex-row justify-between items-center gap-4">
              <div className="text-white">
                <p className="text-sm text-gray-400 mb-1">
                  Ghế đã chọn:{" "}
                  <span className="text-white font-semibold">
                    {booking.selectedSeats.length > 0
                      ? booking.selectedSeats.join(", ")
                      : "Chưa chọn ghế"}
                  </span>
                </p>
                <p className="text-xl font-bold">
                  Tổng tiền:{" "}
                  <span className="text-red-500">
                    {totalPrice.toLocaleString("vi-VN")}đ
                  </span>
                </p>
              </div>
              <button
                onClick={handleConfirmBooking}
                className="bg-red-600 hover:bg-red-700 text-white font-bold py-3 px-8 rounded-lg transition w-full md:w-auto"
              >
                Xác nhận đặt vé
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

// Header Component
const Header: React.FC<{
  searchQuery: string;
  setSearchQuery: (q: string) => void;
}> = ({ searchQuery, setSearchQuery }) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header className="bg-gray-900 shadow-lg sticky top-0 z-40">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between py-4">
          <div className="flex items-center gap-2">
            <Film className="w-8 h-8 text-red-600" />
            <span className="text-2xl font-bold text-white">MovieHub</span>
          </div>

          <nav className="hidden md:flex items-center gap-6">
            <a href="#" className="text-white hover:text-red-500 transition">
              Trang chủ
            </a>
            <a href="#" className="text-gray-300 hover:text-red-500 transition">
              Phim lẻ
            </a>
            <a href="#" className="text-gray-300 hover:text-red-500 transition">
              Phim bộ
            </a>
            <a href="#" className="text-gray-300 hover:text-red-500 transition">
              Thể loại
            </a>
            <a href="#" className="text-gray-300 hover:text-red-500 transition">
              Quốc gia
            </a>
          </nav>

          <div className="flex items-center gap-4">
            <div className="relative hidden md:block">
              <input
                type="text"
                placeholder="Tìm kiếm phim..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="bg-gray-800 text-white px-4 py-2 pl-10 rounded-lg focus:outline-none focus:ring-2 focus:ring-red-600 w-64"
              />
              <Search className="w-5 h-5 text-gray-400 absolute left-3 top-2.5" />
            </div>

            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="md:hidden text-white"
            >
              {mobileMenuOpen ? (
                <X className="w-6 h-6" />
              ) : (
                <Menu className="w-6 h-6" />
              )}
            </button>
          </div>
        </div>

        {mobileMenuOpen && (
          <div className="md:hidden pb-4 border-t border-gray-800 mt-4 pt-4">
            <nav className="flex flex-col gap-4">
              <a href="#" className="text-white hover:text-red-500 transition">
                Trang chủ
              </a>
              <a
                href="#"
                className="text-gray-300 hover:text-red-500 transition"
              >
                Phim lẻ
              </a>
              <a
                href="#"
                className="text-gray-300 hover:text-red-500 transition"
              >
                Phim bộ
              </a>
              <a
                href="#"
                className="text-gray-300 hover:text-red-500 transition"
              >
                Thể loại
              </a>
              <a
                href="#"
                className="text-gray-300 hover:text-red-500 transition"
              >
                Quốc gia
              </a>
            </nav>
          </div>
        )}
      </div>
    </header>
  );
};

// Hero Banner Component
const HeroBanner: React.FC<{ onBooking: (movie: Movie) => void }> = ({
  onBooking,
}) => {
  const heroMovie = moviesData.trending[0];

  return (
    <div className="relative h-[600px] bg-gradient-to-r from-gray-900 to-transparent">
      <img
        src={heroMovie.image}
        alt={heroMovie.title}
        className="absolute inset-0 w-full h-full object-cover opacity-90"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-gray-950 via-transparent to-transparent"></div>

      
    </div>
  );
};

// Movie Card Component
const MovieCard: React.FC<{
  movie: Movie;
  onBooking: (movie: Movie) => void;
}> = ({ movie, onBooking }) => {
  return (
    <div className="group relative bg-gray-900 rounded-lg overflow-hidden transform transition hover:scale-105 hover:shadow-xl flex-shrink-0 w-64">
      <img
        src={movie.image}
        alt={movie.title}
        className="w-full h-96 object-cover"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent opacity-0 group-hover:opacity-100 transition"></div>

      <span className="absolute top-3 left-3 bg-red-600 text-white px-2 py-1 rounded text-xs font-semibold">
        HD
      </span>

      <button
        onClick={() => onBooking(movie)}
        className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 bg-red-600 hover:bg-red-700 text-white font-bold py-2 px-6 rounded-lg opacity-0 group-hover:opacity-100 transition"
      >
        Đặt vé
      </button>

      <div className="absolute bottom-0 left-0 right-0 p-4 bg-gradient-to-t from-black to-transparent">
        <h3 className="text-white font-bold mb-2 truncate">{movie.title}</h3>
        <div className="flex items-center justify-between text-sm">
          <span className="flex items-center gap-1 text-yellow-500">
            <Star className="w-4 h-4 fill-yellow-500" />
            {movie.rating}
          </span>
          <span className="text-gray-400">{movie.year}</span>
        </div>
      </div>
    </div>
  );
};

// Movie Section Component
const MovieSection: React.FC<{
  title: string;
  movies: Movie[];
  onBooking: (movie: Movie) => void;
}> = ({ title, movies, onBooking }) => {
  return (
    <section className="py-12">
      <div className="container mx-auto px-4">
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-3xl font-bold text-white">{title}</h2>
          <a href="#" className="text-red-500 hover:text-red-600 font-semibold">
            Xem tất cả →
          </a>
        </div>

        <div className="flex gap-6 overflow-x-auto pb-4 scrollbar-hide">
          {movies.map((movie) => (
            <MovieCard key={movie.id} movie={movie} onBooking={onBooking} />
          ))}
        </div>
      </div>
    </section>
  );
};

// Footer Component
const Footer: React.FC = () => {
  return (
    <footer className="bg-gray-950 text-gray-300 py-12 mt-12">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div>
            <div className="flex items-center gap-2 mb-4">
              <Film className="w-8 h-8 text-red-600" />
              <span className="text-2xl font-bold text-white">MovieHub</span>
            </div>
            <p className="text-sm">
              Nền tảng đặt vé xem phim trực tuyến hàng đầu với hàng ngàn bộ phim
              chất lượng cao.
            </p>
          </div>

          <div>
            <h3 className="text-white font-semibold mb-4">Danh mục</h3>
            <ul className="space-y-2 text-sm">
              <li>
                <a href="#" className="hover:text-red-500 transition">
                  Phim lẻ
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-red-500 transition">
                  Phim bộ
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-red-500 transition">
                  Phim chiếu rạp
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-red-500 transition">
                  Phim sắp chiếu
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-white font-semibold mb-4">Thể loại</h3>
            <ul className="space-y-2 text-sm">
              <li>
                <a href="#" className="hover:text-red-500 transition">
                  Hành động
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-red-500 transition">
                  Kinh dị
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-red-500 transition">
                  Hài hước
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-red-500 transition">
                  Tình cảm
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-white font-semibold mb-4">Hỗ trợ</h3>
            <ul className="space-y-2 text-sm">
              <li>
                <a href="#" className="hover:text-red-500 transition">
                  Liên hệ
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-red-500 transition">
                  Điều khoản
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-red-500 transition">
                  Chính sách
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-red-500 transition">
                  FAQ
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-800 mt-8 pt-8 text-center text-sm">
          <p>© 2023 MovieHub. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

// Main App Component
export default function HomePage() {
  const [searchQuery, setSearchQuery] = useState("");
  const [booking, setBooking] = useState<BookingState>({
    selectedMovie: null,
    selectedTime: null,
    selectedSeats: [],
  });

  const handleBooking = (movie: Movie) => {
    setBooking({
      selectedMovie: movie,
      selectedTime: null,
      selectedSeats: [],
    });
  };

  return (
    <div className="bg-gray-950 min-h-screen">
      <Header searchQuery={searchQuery} setSearchQuery={setSearchQuery} />
      <HeroBanner onBooking={handleBooking} />
      <MovieSection
        title="🔥 Phim đang thịnh hành"
        movies={moviesData.trending}
        onBooking={handleBooking}
      />
      <MovieSection
        title="🎬 Phim phổ biến"
        movies={moviesData.popular}
        onBooking={handleBooking}
      />
      <MovieSection
        title="⭐ Phim được đánh giá cao"
        movies={moviesData.topRated}
        onBooking={handleBooking}
      />
      <Footer />

      {booking.selectedMovie && (
        <SeatSelectionModal
          movie={booking.selectedMovie}
          onClose={() =>
            setBooking({
              selectedMovie: null,
              selectedTime: null,
              selectedSeats: [],
            })
          }
          booking={booking}
          setBooking={setBooking}
        />
      )}

      <style
        dangerouslySetInnerHTML={{
          __html: `
        .scrollbar-hide::-webkit-scrollbar {
          display: none;
        }
        .scrollbar-hide {
          -ms-overflow-style: none;
          scrollbar-width: none;
        }
      `,
        }}
      />
    </div>
  );
}
