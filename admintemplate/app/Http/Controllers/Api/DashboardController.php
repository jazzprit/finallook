<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Appointment;
use App\Models\AppointmentService;
use App\Models\Customer;
use App\Models\MasterWorkingHour;
use App\Models\Review;
use App\Models\Role;
use App\Models\Service;
use App\Models\StoreDay;
use App\Models\User;
use Carbon\Carbon;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;

class DashboardController extends Controller
{
    public function getStats(Request $request): JsonResponse
    {
        $period = strtolower($request->get('period', 'daily')); // 'daily', 'weekly', 'monthly', 'yearly'
        $today = Carbon::today();
        $now = Carbon::now();

        $masterRole = Role::where('slug', 'master')->first();
        $masterRoleId = $masterRole ? $masterRole->id : 4;

        // Base KPI counts
        $totalCustomers = Customer::count();
        $totalMasters = User::where('role_id', $masterRoleId)->count();
        $totalServices = Service::where('status', 'Active')->count();

        // Timeframe boundary resolution
        switch ($period) {
            case 'daily':
                $startDate = $today->copy()->startOfDay();
                $endDate = $today->copy()->endOfDay();
                $periodLabel = 'Today';
                break;
            case 'monthly':
                $startDate = $now->copy()->startOfMonth();
                $endDate = $now->copy()->endOfMonth();
                $periodLabel = 'This Month';
                break;
            case 'yearly':
                $startDate = $now->copy()->startOfYear();
                $endDate = $now->copy()->endOfYear();
                $periodLabel = 'This Year';
                break;
            case 'weekly':
            default:
                $period = 'weekly';
                $startDate = $now->copy()->startOfWeek();
                $endDate = $now->copy()->endOfWeek();
                $periodLabel = 'This Week';
                break;
        }

        // Timeframe Specific KPI Counts
        $periodAppointments = Appointment::whereBetween('appointment_date', [$startDate->toDateString(), $endDate->toDateString()])->count();
        
        $todayAppointments = Appointment::whereDate('appointment_date', $today)->count();
        $upcomingAppointments = Appointment::whereDate('appointment_date', '>', $today)->whereNotIn('status', ['Cancelled', 'Completed', 'No Show'])->count();
        $pendingAppointments = Appointment::where('status', 'Pending')->count();
        $completedAppointments = Appointment::whereBetween('appointment_date', [$startDate->toDateString(), $endDate->toDateString()])->where('status', 'Completed')->count();
        $cancelledAppointments = Appointment::whereBetween('appointment_date', [$startDate->toDateString(), $endDate->toDateString()])->where('status', 'Cancelled')->count();
        $noShowAppointments = Appointment::whereBetween('appointment_date', [$startDate->toDateString(), $endDate->toDateString()])->where('status', 'No Show')->count();

        // Revenue calculations (Strictly excludes No Show and Cancelled)
        $selectedPeriodRevenue = Appointment::whereBetween('appointment_date', [$startDate->toDateString(), $endDate->toDateString()])
            ->whereIn('status', ['Completed', 'Confirmed'])
            ->whereNotIn('status', ['No Show', 'Cancelled'])
            ->sum('total_amount');

        $todayRevenue = Appointment::whereDate('appointment_date', $today)
            ->whereIn('status', ['Completed', 'Confirmed'])
            ->whereNotIn('status', ['No Show', 'Cancelled'])
            ->sum('total_amount');

        $thisMonthRevenue = Appointment::whereBetween('appointment_date', [$now->copy()->startOfMonth()->toDateString(), $now->copy()->endOfMonth()->toDateString()])
            ->whereIn('status', ['Completed', 'Confirmed'])
            ->whereNotIn('status', ['No Show', 'Cancelled'])
            ->sum('total_amount');

        // Advanced Metrics: ARPU, Chair Utilization, Rebooking Rate
        $avgTicketSize = $completedAppointments > 0 ? round($selectedPeriodRevenue / $completedAppointments, 2) : 0;

        $totalDurationMinutes = Appointment::whereBetween('appointment_date', [$startDate->toDateString(), $endDate->toDateString()])
            ->whereIn('status', ['Completed', 'Confirmed'])
            ->sum('duration_minutes');

        $daysCount = max(1, $startDate->diffInDays($endDate) + 1);
        $totalAvailableShopMinutes = $daysCount * 8 * 60 * max(1, $totalMasters); // 8 hrs x 60 min x masters
        $chairUtilizationRate = min(100, round(($totalDurationMinutes / max(1, $totalAvailableShopMinutes)) * 100, 1));

        $totalClientsWithBookings = DB::table('appointments')->distinct('customer_id')->count('customer_id');
        $repeatClientsCount = DB::table('appointments')
            ->select('customer_id')
            ->groupBy('customer_id')
            ->havingRaw('COUNT(*) > 1')
            ->get()
            ->count();
        $rebookingRate = $totalClientsWithBookings > 0 ? round(($repeatClientsCount / $totalClientsWithBookings) * 100, 1) : 0;

        // Review Metrics
        $totalReviews = Review::where('status', 'Approved')->count();
        $avgRating = Review::where('status', 'Approved')->avg('rating');

        // Dynamic Trend Revenue Chart Generation based on Period
        $revenueChart = [];

        if ($period === 'daily') {
            for ($i = 6; $i >= 0; $i--) {
                $day = $today->copy()->subDays($i);
                $dayRev = Appointment::whereDate('appointment_date', $day->toDateString())
                    ->whereIn('status', ['Completed', 'Confirmed'])
                    ->whereNotIn('status', ['No Show', 'Cancelled'])
                    ->sum('total_amount');

                $revenueChart[] = [
                    'label' => $day->format('M d'),
                    'day' => $day->format('D'),
                    'date' => $day->format('M d'),
                    'revenue' => (float)$dayRev,
                ];
            }
        } elseif ($period === 'weekly') {
            $startOfWeek = $now->copy()->startOfWeek();
            for ($i = 0; $i < 7; $i++) {
                $day = $startOfWeek->copy()->addDays($i);
                $dayRev = Appointment::whereDate('appointment_date', $day->toDateString())
                    ->whereIn('status', ['Completed', 'Confirmed'])
                    ->whereNotIn('status', ['No Show', 'Cancelled'])
                    ->sum('total_amount');

                $revenueChart[] = [
                    'label' => $day->format('D (M d)'),
                    'day' => $day->format('D'),
                    'date' => $day->format('M d'),
                    'revenue' => (float)$dayRev,
                ];
            }
        } elseif ($period === 'monthly') {
            $startOfMonthCopy = $now->copy()->startOfMonth();
            for ($w = 0; $w < 4; $w++) {
                $wStart = $startOfMonthCopy->copy()->addWeeks($w);
                $wEnd = $wStart->copy()->addDays(6)->min($now->copy()->endOfMonth());

                $wRev = Appointment::whereBetween('appointment_date', [$wStart->toDateString(), $wEnd->toDateString()])
                    ->whereIn('status', ['Completed', 'Confirmed'])
                    ->whereNotIn('status', ['No Show', 'Cancelled'])
                    ->sum('total_amount');

                $revenueChart[] = [
                    'label' => 'Week ' . ($w + 1),
                    'day' => 'W' . ($w + 1),
                    'date' => $wStart->format('M d') . ' - ' . $wEnd->format('M d'),
                    'revenue' => (float)$wRev,
                ];
            }
        } elseif ($period === 'yearly') {
            for ($m = 1; $m <= 12; $m++) {
                $mStart = Carbon::create($now->year, $m, 1)->startOfMonth();
                $mEnd = $mStart->copy()->endOfMonth();

                $mRev = Appointment::whereBetween('appointment_date', [$mStart->toDateString(), $mEnd->toDateString()])
                    ->whereIn('status', ['Completed', 'Confirmed'])
                    ->whereNotIn('status', ['No Show', 'Cancelled'])
                    ->sum('total_amount');

                $revenueChart[] = [
                    'label' => $mStart->format('M'),
                    'day' => $mStart->format('M'),
                    'date' => $mStart->format('M Y'),
                    'revenue' => (float)$mRev,
                ];
            }
        }

        // Popular Services Top List
        $popularServices = AppointmentService::whereHas('appointment', function ($q) use ($startDate, $endDate) {
                $q->whereBetween('appointment_date', [$startDate->toDateString(), $endDate->toDateString()])
                  ->whereIn('status', ['Completed', 'Confirmed']);
            })
            ->select('service_name', DB::raw('count(*) as total_bookings'), DB::raw('sum(subtotal) as total_revenue'))
            ->groupBy('service_name')
            ->orderBy('total_bookings', 'desc')
            ->limit(5)
            ->get();

        // Top Masters Metrics
        $topMasters = User::where('role_id', $masterRoleId)
            ->withCount(['appointments as total_appointments' => function ($q) use ($startDate, $endDate) {
                $q->whereBetween('appointment_date', [$startDate->toDateString(), $endDate->toDateString()])
                  ->whereIn('status', ['Completed', 'Confirmed']);
            }])
            ->with(['masterProfile'])
            ->get()
            ->map(function ($master) use ($startDate, $endDate) {
                $revenue = Appointment::where('master_id', $master->id)
                    ->whereBetween('appointment_date', [$startDate->toDateString(), $endDate->toDateString()])
                    ->whereIn('status', ['Completed', 'Confirmed'])
                    ->whereNotIn('status', ['No Show', 'Cancelled'])
                    ->sum('total_amount');
                $rating = Review::where('master_id', $master->id)->where('status', 'Approved')->avg('rating');

                return [
                    'id' => $master->id,
                    'name' => $master->full_name,
                    'photo' => $master->photo,
                    'appointments_count' => $master->total_appointments,
                    'total_revenue' => (float)$revenue,
                    'avg_rating' => $rating ? round($rating, 1) : 5.0,
                ];
            })
            ->sortByDesc('total_revenue')
            ->values()
            ->take(5);

        // Barbers On Duty Today Widget
        $todayDayOfWeek = $today->dayOfWeek; // 0=Sunday, 6=Saturday
        $mastersOnDuty = User::where('role_id', $masterRoleId)
            ->get()
            ->map(function ($master) use ($today, $todayDayOfWeek) {
                $wh = MasterWorkingHour::where('master_id', $master->id)->where('day_of_week', $todayDayOfWeek)->first();
                $offDay = StoreDay::where('owner_type', 'MASTER')
                    ->where('owner_id', $master->id)
                    ->where('from_date', '<=', $today->toDateString())
                    ->where('to_date', '>=', $today->toDateString())
                    ->exists();

                $isWorking = ($wh && $wh->is_open && !$offDay);
                $todayAppts = Appointment::where('master_id', $master->id)->whereDate('appointment_date', $today)->count();

                return [
                    'id' => $master->id,
                    'name' => $master->full_name,
                    'is_working' => $isWorking,
                    'hours' => $isWorking ? (substr($wh->opening_time, 0, 5) . ' - ' . substr($wh->closing_time, 0, 5)) : 'Day Off / Leave',
                    'today_appointments' => $todayAppts,
                ];
            });

        // VIP Customers Leaderboard
        $vipCustomers = Customer::withCount(['appointments as completed_count' => function ($q) {
                $q->whereIn('status', ['Completed', 'Confirmed']);
            }])
            ->get()
            ->map(function ($customer) {
                $spent = Appointment::where('customer_id', $customer->id)
                    ->whereIn('status', ['Completed', 'Confirmed'])
                    ->sum('total_amount');

                return [
                    'id' => $customer->id,
                    'name' => $customer->full_name,
                    'email' => $customer->email,
                    'phone' => $customer->phone,
                    'completed_count' => $customer->completed_count,
                    'total_spent' => (float)$spent,
                ];
            })
            ->sortByDesc('total_spent')
            ->values()
            ->take(5);

        // Recent Reviews Feed
        $recentReviews = Review::with(['customer', 'master'])
            ->orderBy('id', 'desc')
            ->limit(5)
            ->get();

        return response()->json([
            'period' => $period,
            'period_label' => $periodLabel,
            'kpis' => [
                'total_customers' => $totalCustomers,
                'total_masters' => $totalMasters,
                'total_services' => $totalServices,
                'selected_period_revenue' => (float)$selectedPeriodRevenue,
                'period_appointments' => $periodAppointments,
                'today_appointments' => $todayAppointments,
                'upcoming_appointments' => $upcomingAppointments,
                'pending_appointments' => $pendingAppointments,
                'completed_appointments' => $completedAppointments,
                'cancelled_appointments' => $cancelledAppointments,
                'no_show_appointments' => $noShowAppointments,
                'today_revenue' => (float)$todayRevenue,
                'this_month_revenue' => (float)$thisMonthRevenue,
                'total_reviews' => $totalReviews,
                'avg_rating' => $avgRating ? round($avgRating, 1) : 5.0,
                'avg_ticket_size' => (float)$avgTicketSize,
                'chair_utilization_rate' => (float)$chairUtilizationRate,
                'rebooking_rate' => (float)$rebookingRate,
            ],
            'revenue_chart' => $revenueChart,
            'popular_services' => $popularServices,
            'top_masters' => $topMasters,
            'masters_on_duty' => $mastersOnDuty,
            'vip_customers' => $vipCustomers,
            'recent_reviews' => $recentReviews,
        ]);
    }
}
