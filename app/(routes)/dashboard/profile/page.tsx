"use client";

import React, { useContext, useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { UserDetailContext } from "@/context/UserDetailContext";
import { useUser } from "@clerk/nextjs";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Separator } from "@/components/ui/separator";
import { 
  User, 
  Mail, 
  Calendar, 
  CreditCard, 
  Settings, 
  Shield,
  Activity,
  Clock,
  Award,
  MapPin,
  Smartphone,
  Globe,
  Heart,
  Brain,
  TrendingUp,
  Zap,
  Star
} from "lucide-react";
import { motion } from "motion/react";

const ProfilePage = () => {
  const { user } = useUser();
  const { userDetail } = useContext(UserDetailContext);
  const [activeTab, setActiveTab] = useState("overview");
  const [currentTime, setCurrentTime] = useState(new Date());
  const [onlineStatus, setOnlineStatus] = useState(true);

  // Real-time clock update
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentTime(new Date());
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  // Calculate days since joining
  const joinDate = new Date(user?.createdAt || Date.now());
  const daysSinceJoining = Math.floor((Date.now() - joinDate.getTime()) / (1000 * 60 * 60 * 24));
  
  // Calculate account age in a readable format
  const getAccountAge = () => {
    if (daysSinceJoining < 30) return `${daysSinceJoining} days`;
    if (daysSinceJoining < 365) return `${Math.floor(daysSinceJoining / 30)} months`;
    return `${Math.floor(daysSinceJoining / 365)} years`;
  };

  const profileStats = [
    {
      icon: Activity,
      label: "Total Sessions",
      value: "24",
      change: "+3 this week",
      color: "text-blue-600",
      bgColor: "bg-blue-50",
      trend: "up"
    },
    {
      icon: Clock,
      label: "Hours Consulted",
      value: "18.5",
      change: "+2.5 this month",
      color: "text-green-600",
      bgColor: "bg-green-50",
      trend: "up"
    },
    {
      icon: Heart,
      label: "Health Score",
      value: "96.8%",
      change: "+2.1% improved",
      color: "text-emerald-600",
      bgColor: "bg-emerald-50",
      trend: "up"
    },
    {
      icon: CreditCard,
      label: "Credits Left",
      value: userDetail?.credits || "0",
      change: "Unlimited plan",
      color: "text-orange-600",
      bgColor: "bg-orange-50",
      trend: "stable"
    }
  ];

  const realTimeData = [
    {
      label: "Account Status",
      value: onlineStatus ? "Active" : "Offline",
      icon: Globe,
      color: onlineStatus ? "text-green-600" : "text-red-600"
    },
    {
      label: "Current Time",
      value: currentTime.toLocaleTimeString(),
      icon: Clock,
      color: "text-blue-600"
    },
    {
      label: "Days Active",
      value: `${daysSinceJoining} days`,
      icon: Calendar,
      color: "text-purple-600"
    },
    {
      label: "Account Age",
      value: getAccountAge(),
      icon: Award,
      color: "text-emerald-600"
    }
  ];

  const recentActivity = [
    {
      date: new Date(Date.now() - 1000 * 60 * 60 * 2).toISOString(), // 2 hours ago
      action: "Consulted with AI Cardiologist",
      status: "Completed",
      duration: "25 min",
      type: "consultation"
    },
    {
      date: new Date(Date.now() - 1000 * 60 * 60 * 24).toISOString(), // 1 day ago
      action: "Health Report Generated",
      status: "Available",
      duration: "Instant",
      type: "report"
    },
    {
      date: new Date(Date.now() - 1000 * 60 * 60 * 24 * 3).toISOString(), // 3 days ago
      action: "Consulted with AI Dermatologist",
      status: "Completed",
      duration: "18 min",
      type: "consultation"
    },
    {
      date: new Date(Date.now() - 1000 * 60 * 60 * 24 * 7).toISOString(), // 1 week ago
      action: "Profile Updated",
      status: "Completed",
      duration: "2 min",
      type: "profile"
    },
    {
      date: new Date(user?.createdAt || Date.now()).toISOString(),
      action: "Account Created",
      status: "Completed",
      duration: "Initial setup",
      type: "account"
    }
  ];

  // Get relative time string
  const getRelativeTime = (dateString: string) => {
    const date = new Date(dateString);
    const now = new Date();
    const diffInSeconds = Math.floor((now.getTime() - date.getTime()) / 1000);
    
    if (diffInSeconds < 60) return "Just now";
    if (diffInSeconds < 3600) return `${Math.floor(diffInSeconds / 60)} minutes ago`;
    if (diffInSeconds < 86400) return `${Math.floor(diffInSeconds / 3600)} hours ago`;
    if (diffInSeconds < 604800) return `${Math.floor(diffInSeconds / 86400)} days ago`;
    if (diffInSeconds < 2592000) return `${Math.floor(diffInSeconds / 604800)} weeks ago`;
    return date.toLocaleDateString();
  };

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-slate-800 dark:text-slate-100">
            My Profile
          </h1>
          <p className="text-neutral-600 dark:text-neutral-400 mt-1">
            Manage your account settings and view your health journey
          </p>
        </div>
        <Button variant="outline" className="flex items-center gap-2">
          <Settings className="w-4 h-4" />
          Edit Profile
        </Button>
      </div>

      {/* Profile Overview Card */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        <Card className="border-0 shadow-lg bg-gradient-to-r from-emerald-50 to-blue-50 dark:from-emerald-900/20 dark:to-blue-900/20">
          <CardContent className="p-8">
            <div className="flex flex-col md:flex-row items-center gap-6">
              <Avatar className="w-24 h-24 border-4 border-white shadow-lg">
                <AvatarImage src={user?.imageUrl} alt={user?.fullName || "User"} />
                <AvatarFallback className="text-2xl font-bold bg-emerald-600 text-white">
                  {user?.firstName?.charAt(0)}{user?.lastName?.charAt(0)}
                </AvatarFallback>
              </Avatar>
              
              <div className="text-center md:text-left flex-1">
                <h2 className="text-2xl font-bold text-slate-800 dark:text-slate-100">
                  {user?.fullName || "Anonymous User"}
                </h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-4">
                  <div className="flex items-center gap-2 text-neutral-600 dark:text-neutral-400">
                    <Mail className="w-4 h-4" />
                    <span className="text-sm">{user?.primaryEmailAddress?.emailAddress}</span>
                  </div>
                  <div className="flex items-center gap-2 text-neutral-600 dark:text-neutral-400">
                    <Calendar className="w-4 h-4" />
                    <span className="text-sm">
                      Joined {joinDate.toLocaleDateString('en-US', { 
                        year: 'numeric', 
                        month: 'long', 
                        day: 'numeric' 
                      })}
                    </span>
                  </div>
                  <div className="flex items-center gap-2 text-neutral-600 dark:text-neutral-400">
                    <Clock className="w-4 h-4" />
                    <span className="text-sm">
                      Last seen: {currentTime.toLocaleTimeString()}
                    </span>
                  </div>
                  <div className="flex items-center gap-2 text-neutral-600 dark:text-neutral-400">
                    <Globe className="w-4 h-4" />
                    <span className="text-sm">
                      {daysSinceJoining} days active
                    </span>
                  </div>
                </div>
                <div className="flex flex-wrap items-center gap-2 mt-4">
                  <Badge variant="secondary" className="bg-emerald-100 text-emerald-700">
                    <Shield className="w-3 h-3 mr-1" />
                    Verified Account
                  </Badge>
                  <Badge variant="outline" className="bg-blue-50 text-blue-700 border-blue-200">
                    <Heart className="w-3 h-3 mr-1" />
                    Premium Health Plan
                  </Badge>
                  <Badge variant="secondary" className={`${onlineStatus ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'}`}>
                    <div className={`w-2 h-2 rounded-full mr-2 ${onlineStatus ? 'bg-green-500' : 'bg-red-500'} animate-pulse`}></div>
                    {onlineStatus ? 'Online' : 'Offline'}
                  </Badge>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </motion.div>

      {/* Stats Grid */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.1 }}
        className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6"
      >
        {profileStats.map((stat, index) => (
          <Card key={index} className="hover:shadow-lg transition-all duration-300 hover:scale-105">
            <CardContent className="p-6">
              <div className="flex items-start justify-between">
                <div className="flex items-center gap-4">
                  <div className={`p-3 rounded-full ${stat.bgColor}`}>
                    <stat.icon className={`w-6 h-6 ${stat.color}`} />
                  </div>
                  <div>
                    <p className="text-sm text-neutral-600 dark:text-neutral-400">
                      {stat.label}
                    </p>
                    <p className="text-2xl font-bold text-slate-800 dark:text-slate-100">
                      {stat.value}
                    </p>
                    <div className="flex items-center gap-1 mt-1">
                      <TrendingUp className={`w-3 h-3 ${stat.trend === 'up' ? 'text-green-600' : 'text-neutral-400'}`} />
                      <span className={`text-xs ${stat.trend === 'up' ? 'text-green-600' : 'text-neutral-500'}`}>
                        {stat.change}
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </motion.div>

      {/* Real-time Data Section */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.2 }}
      >
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Zap className="w-5 h-5 text-emerald-600" />
              Real-time Information
            </CardTitle>
            <CardDescription>
              Live data and account status updates
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {realTimeData.map((item, index) => (
                <div key={index} className="flex items-center gap-3 p-4 bg-neutral-50 dark:bg-neutral-800 rounded-lg">
                  <item.icon className={`w-5 h-5 ${item.color}`} />
                  <div>
                    <p className="text-sm text-neutral-600 dark:text-neutral-400">
                      {item.label}
                    </p>
                    <p className="font-semibold text-slate-800 dark:text-slate-100">
                      {item.value}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </motion.div>

      {/* Content Tabs */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Recent Activity */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="lg:col-span-2"
        >
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Activity className="w-5 h-5 text-emerald-600" />
                Recent Activity
              </CardTitle>
              <CardDescription>
                Your latest consultations and health activities
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {recentActivity.map((activity, index) => (
                  <div key={index} className="flex items-center justify-between p-4 rounded-lg bg-neutral-50 dark:bg-neutral-800 hover:bg-neutral-100 dark:hover:bg-neutral-700 transition-colors">
                    <div className="flex items-center gap-3">
                      <div className={`p-2 rounded-lg ${
                        activity.type === 'consultation' ? 'bg-blue-100 text-blue-600' :
                        activity.type === 'report' ? 'bg-green-100 text-green-600' :
                        activity.type === 'profile' ? 'bg-purple-100 text-purple-600' :
                        'bg-orange-100 text-orange-600'
                      }`}>
                        {activity.type === 'consultation' ? <Brain className="w-4 h-4" /> :
                         activity.type === 'report' ? <Activity className="w-4 h-4" /> :
                         activity.type === 'profile' ? <User className="w-4 h-4" /> :
                         <Star className="w-4 h-4" />}
                      </div>
                      <div>
                        <p className="font-medium text-slate-800 dark:text-slate-100">
                          {activity.action}
                        </p>
                        <div className="flex items-center gap-4 text-sm text-neutral-600 dark:text-neutral-400">
                          <span>{getRelativeTime(activity.date)}</span>
                          <span>•</span>
                          <span>{activity.duration}</span>
                        </div>
                      </div>
                    </div>
                    <Badge 
                      variant="secondary" 
                      className={`${
                        activity.status === 'Completed' ? 'bg-green-100 text-green-700' :
                        activity.status === 'Available' ? 'bg-blue-100 text-blue-700' :
                        'bg-gray-100 text-gray-700'
                      }`}
                    >
                      {activity.status}
                    </Badge>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </motion.div>

        {/* Account Information */}
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5, delay: 0.3 }}
        >
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <User className="w-5 h-5 text-emerald-600" />
                Account Info
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <label className="text-sm font-medium text-neutral-600 dark:text-neutral-400">
                  Full Name
                </label>
                <p className="text-slate-800 dark:text-slate-100 font-medium">
                  {user?.fullName || "Not provided"}
                </p>
              </div>
              
              <Separator />
              
              <div>
                <label className="text-sm font-medium text-neutral-600 dark:text-neutral-400">
                  Email Address
                </label>
                <p className="text-slate-800 dark:text-slate-100 font-medium">
                  {user?.primaryEmailAddress?.emailAddress}
                </p>
              </div>
              
              <Separator />
              
              <div>
                <label className="text-sm font-medium text-neutral-600 dark:text-neutral-400">
                  Member Since
                </label>
                <p className="text-slate-800 dark:text-slate-100 font-medium">
                  {joinDate.toLocaleDateString('en-US', { 
                    year: 'numeric', 
                    month: 'long', 
                    day: 'numeric' 
                  })}
                </p>
                <p className="text-xs text-neutral-500">
                  {getAccountAge()} ago
                </p>
              </div>
              
              <Separator />
              
              <div>
                <label className="text-sm font-medium text-neutral-600 dark:text-neutral-400">
                  Account Status
                </label>
                <div className="flex items-center gap-2 mt-1">
                  <div className={`w-2 h-2 rounded-full ${onlineStatus ? 'bg-green-500' : 'bg-red-500'} animate-pulse`}></div>
                  <p className="text-slate-800 dark:text-slate-100 font-medium">
                    {onlineStatus ? 'Active' : 'Inactive'}
                  </p>
                </div>
              </div>
              
              <Separator />
              
              <div>
                <label className="text-sm font-medium text-neutral-600 dark:text-neutral-400">
                  Current Time
                </label>
                <p className="text-slate-800 dark:text-slate-100 font-medium">
                  {currentTime.toLocaleString()}
                </p>
              </div>
              
              <Separator />
              
              <div>
                <label className="text-sm font-medium text-neutral-600 dark:text-neutral-400">
                  Credits Remaining
                </label>
                <p className="text-slate-800 dark:text-slate-100 font-medium">
                  {userDetail?.credits || 'Unlimited'} credits
                </p>
              </div>

              <Button className="w-full mt-4" variant="outline">
                <Settings className="w-4 h-4 mr-2" />
                Manage Account
              </Button>
            </CardContent>
          </Card>
        </motion.div>
      </div>
    </div>
  );
};

export default ProfilePage;