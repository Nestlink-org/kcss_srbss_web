"use client";

import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import Link from 'next/link';

interface Event {
  id: number;
  title: string;
  description: string;
  date: string;
  time: string;
  type: 'workshop' | 'webinar' | 'seminar' | 'meeting';
  location: string;
  virtualLink?: string;
  organizer: string;
  attendees: number;
  maxAttendees: number;
  isFeatured: boolean;
  status: 'upcoming' | 'ongoing' | 'completed';
  tags: string[];
}

const NewsEventsPage = () => {
  const [selectedType, setSelectedType] = useState<string>('all');
  const [events, setEvents] = useState<Event[]>([
    {
      id: 1,
      title: 'Retirement Planning Basics Workshop',
      description: 'Learn the fundamentals of retirement planning, including savings strategies, investment options, and tax considerations.',
      date: '2024-11-15',
      time: '10:00 AM - 12:00 PM',
      type: 'workshop',
      location: 'Main Conference Hall, Nairobi',
      virtualLink: 'https://meet.google.com/abc-defg-hij',
      organizer: 'Retirement Planning Team',
      attendees: 45,
      maxAttendees: 100,
      isFeatured: true,
      status: 'upcoming',
      tags: ['Beginner', 'Planning', 'Savings']
    },
    {
      id: 2,
      title: 'Investment Strategies Webinar',
      description: 'Expert insights on building a diversified retirement portfolio and managing investment risks.',
      date: '2024-11-20',
      time: '2:00 PM - 4:00 PM',
      type: 'webinar',
      location: 'Virtual Event',
      virtualLink: 'https://zoom.us/j/1234567890',
      organizer: 'Investment Advisory Board',
      attendees: 120,
      maxAttendees: 500,
      isFeatured: true,
      status: 'upcoming',
      tags: ['Investment', 'Strategy', 'Expert']
    },
    {
      id: 3,
      title: 'Annual Members Meeting',
      description: 'Review of the past year\'s performance, future plans, and Q&A session with scheme management.',
      date: '2024-11-25',
      time: '9:00 AM - 1:00 PM',
      type: 'meeting',
      location: 'Grand Ballroom, Sarova Stanley',
      organizer: 'Scheme Administration',
      attendees: 300,
      maxAttendees: 500,
      isFeatured: false,
      status: 'upcoming',
      tags: ['Annual', 'Members', 'Review']
    },
    {
      id: 4,
      title: 'Tax Efficiency Seminar',
      description: 'Strategies for tax-efficient retirement savings and withdrawals.',
      date: '2024-12-05',
      time: '11:00 AM - 1:00 PM',
      type: 'seminar',
      location: 'Training Room 3, Mombasa Branch',
      organizer: 'Tax Advisory Unit',
      attendees: 25,
      maxAttendees: 50,
      isFeatured: false,
      status: 'upcoming',
      tags: ['Tax', 'Efficiency', 'Planning']
    },
    {
      id: 5,
      title: 'Retirement Health Care Planning',
      description: 'Understanding health care costs in retirement and planning strategies.',
      date: '2024-12-12',
      time: '3:00 PM - 5:00 PM',
      type: 'workshop',
      location: 'Virtual Event',
      virtualLink: 'https://teams.microsoft.com/l/meetup-join/19:meeting',
      organizer: 'Healthcare Planning Team',
      attendees: 80,
      maxAttendees: 200,
      isFeatured: true,
      status: 'upcoming',
      tags: ['Healthcare', 'Planning', 'Medical']
    },
    {
      id: 6,
      title: 'Portfolio Review Session',
      description: 'One-on-one portfolio review sessions with financial advisors.',
      date: '2024-10-30',
      time: '9:00 AM - 5:00 PM',
      type: 'meeting',
      location: 'Various Advisor Offices',
      organizer: 'Financial Advisors',
      attendees: 15,
      maxAttendees: 20,
      isFeatured: false,
      status: 'ongoing',
      tags: ['Portfolio', 'Review', 'Advisory']
    },
    {
      id: 7,
      title: 'Early Retirement Strategies',
      description: 'Achieving financial independence and retiring early - strategies and case studies.',
      date: '2024-10-25',
      time: '2:00 PM - 4:00 PM',
      type: 'webinar',
      location: 'Virtual Event',
      organizer: 'Retirement Planning Team',
      attendees: 95,
      maxAttendees: 150,
      isFeatured: false,
      status: 'completed',
      tags: ['Early Retirement', 'FIRE', 'Strategy']
    },
    {
      id: 8,
      title: 'Social Security Benefits Workshop',
      description: 'Understanding and optimizing your social security benefits.',
      date: '2024-10-20',
      time: '10:00 AM - 12:00 PM',
      type: 'workshop',
      location: 'Community Center, Nakuru',
      organizer: 'Benefits Advisory',
      attendees: 40,
      maxAttendees: 60,
      isFeatured: false,
      status: 'completed',
      tags: ['Social Security', 'Benefits', 'Government']
    }
  ]);

  const [filteredEvents, setFilteredEvents] = useState<Event[]>(events);

  const eventTypes = [
    { id: 'all', name: 'All Events', icon: '📅' },
    { id: 'workshop', name: 'Workshops', icon: '🎓' },
    { id: 'webinar', name: 'Webinars', icon: '💻' },
    { id: 'seminar', name: 'Seminars', icon: '🎤' },
    { id: 'meeting', name: 'Meetings', icon: '👥' }
  ];

  const statusTypes = [
    { id: 'upcoming', name: 'Upcoming', color: 'bg-blue-100 text-blue-700' },
    { id: 'ongoing', name: 'Ongoing', color: 'bg-green-100 text-green-700' },
    { id: 'completed', name: 'Completed', color: 'bg-gray-100 text-gray-700' }
  ];

  useEffect(() => {
    let filtered = events;

    // Apply type filter
    if (selectedType !== 'all') {
      filtered = filtered.filter(event => event.type === selectedType);
    }

    setFilteredEvents(filtered);
  }, [selectedType, events]);

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', {
      weekday: 'short',
      year: 'numeric',
      month: 'short',
      day: 'numeric'
    });
  };

  const getEventStatus = (event: Event) => {
    const eventDate = new Date(event.date);
    const today = new Date();
    
    if (eventDate < today) return 'completed';
    if (eventDate.toDateString() === today.toDateString()) return 'ongoing';
    return 'upcoming';
  };

  const getAttendancePercentage = (attendees: number, maxAttendees: number) => {
    return (attendees / maxAttendees) * 100;
  };

  const getEventIcon = (type: string) => {
    switch (type) {
      case 'workshop': return '🎓';
      case 'webinar': return '💻';
      case 'seminar': return '🎤';
      case 'meeting': return '👥';
      default: return '📅';
    }
  };

  const upcomingEvents = events.filter(event => getEventStatus(event) === 'upcoming');
  const ongoingEvents = events.filter(event => getEventStatus(event) === 'ongoing');
  const pastEvents = events.filter(event => getEventStatus(event) === 'completed');

  return (
    <div className="min-h-screen bg-linear-to-b from-blue-50 via-white to-blue-50">
      {/* Header */}
      <div className="bg-linear-to-r from-blue-900 via-blue-800 to-blue-900 py-16">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
            >
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-linear-to-r from-orange-500 to-orange-600 mb-6">
                <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                </svg>
                <span className="text-white font-semibold">Events Calendar</span>
              </div>
              
              <h1 className="text-4xl md:text-5xl font-bold text-white mb-6">
                Upcoming <span className="text-orange-400">Events</span> & Workshops
              </h1>
              
              <p className="text-xl text-blue-100 mb-8 leading-relaxed max-w-3xl mx-auto">
                Join our educational workshops, webinars, and meetings to learn more about retirement planning, 
                investment strategies, and maximizing your benefits.
              </p>
            </motion.div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="container mx-auto px-4 py-12">
        {/* Event Type Filters */}
        <div className="mb-12">
          <h2 className="text-2xl font-bold text-blue-950 mb-6 text-center">Browse Events by Type</h2>
          <div className="flex flex-wrap gap-3 justify-center">
            {eventTypes.map((type) => (
              <button
                key={type.id}
                onClick={() => setSelectedType(type.id)}
                className={`px-5 py-3 rounded-xl font-medium transition-all duration-300 flex items-center gap-3 ${
                  selectedType === type.id
                    ? 'bg-linear-to-r from-blue-600 to-blue-700 text-white shadow-lg transform scale-105'
                    : 'bg-white text-blue-700 hover:bg-blue-50 border border-blue-200'
                }`}
              >
                <span className="text-xl">{type.icon}</span>
                <span>{type.name}</span>
              </button>
            ))}
          </div>
        </div>

        {/* Ongoing Events */}
        {ongoingEvents.length > 0 && (
          <div className="mb-12">
            <div className="flex items-center justify-between mb-8">
              <h2 className="text-2xl font-bold text-blue-950 flex items-center gap-3">
                <span className="w-3 h-3 bg-green-500 rounded-full animate-pulse"></span>
                Happening Now
              </h2>
              <span className="px-3 py-1 bg-green-100 text-green-700 text-sm font-medium rounded-full">
                {ongoingEvents.length} Active
              </span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {ongoingEvents.map((event) => (
                <motion.div
                  key={event.id}
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.4 }}
                  className="bg-linear-to-r from-green-50 to-emerald-50 rounded-2xl shadow-lg border border-green-200 overflow-hidden"
                >
                  <div className="p-6">
                    <div className="flex items-start justify-between mb-4">
                      <div className="flex items-center gap-3">
                        <div className="w-12 h-12 rounded-xl bg-green-500 flex items-center justify-center text-white text-2xl">
                          {getEventIcon(event.type)}
                        </div>
                        <div>
                          <span className="px-3 py-1 bg-green-100 text-green-700 text-sm font-medium rounded-full">
                            LIVE NOW
                          </span>
                        </div>
                      </div>
                      <span className="px-3 py-1 bg-white text-green-700 text-sm font-medium rounded-full border border-green-200">
                        {event.type.charAt(0).toUpperCase() + event.type.slice(1)}
                      </span>
                    </div>

                    <h3 className="text-xl font-bold text-gray-900 mb-3">
                      {event.title}
                    </h3>

                    <p className="text-gray-700 mb-6">
                      {event.description}
                    </p>

                    <div className="space-y-4">
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-2">
                          <svg className="w-5 h-5 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                          </svg>
                          <span className="text-gray-700">{event.time}</span>
                        </div>
                        
                        {event.virtualLink ? (
                          <a
                            href={event.virtualLink}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="px-4 py-2 bg-green-600 text-white font-medium rounded-lg hover:bg-green-700 transition-colors"
                          >
                            Join Now
                          </a>
                        ) : (
                          <button className="px-4 py-2 bg-green-600 text-white font-medium rounded-lg hover:bg-green-700 transition-colors">
                            View Details
                          </button>
                        )}
                      </div>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        )}

        {/* Upcoming Events */}
        <div className="mb-12">
          <div className="flex items-center justify-between mb-8">
            <h2 className="text-2xl font-bold text-blue-950">Upcoming Events</h2>
            <span className="text-blue-600">
              {upcomingEvents.length} Events Scheduled
            </span>
          </div>

          {filteredEvents.filter(e => getEventStatus(e) === 'upcoming').length > 0 ? (
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {filteredEvents
                .filter(event => getEventStatus(event) === 'upcoming')
                .map((event) => (
                  <motion.div
                    key={event.id}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.4 }}
                    className="bg-white rounded-xl shadow-md border border-blue-100 hover:shadow-lg transition-all duration-300 overflow-hidden"
                  >
                    <div className="p-6">
                      <div className="flex items-start justify-between mb-4">
                        <div className="flex items-center gap-3">
                          <div className={`w-12 h-12 rounded-xl flex items-center justify-center text-white text-2xl ${
                            event.type === 'workshop' ? 'bg-orange-500' :
                            event.type === 'webinar' ? 'bg-blue-500' :
                            event.type === 'seminar' ? 'bg-purple-500' :
                            'bg-green-500'
                          }`}>
                            {getEventIcon(event.type)}
                          </div>
                          <div>
                            <h3 className="font-bold text-blue-950">{event.title}</h3>
                            <div className="flex items-center gap-2 mt-1">
                              <span className="text-sm text-blue-600">{event.organizer}</span>
                            </div>
                          </div>
                        </div>
                        {event.isFeatured && (
                          <span className="px-3 py-1 bg-orange-100 text-orange-700 text-sm font-medium rounded-full">
                            Featured
                          </span>
                        )}
                      </div>

                      <p className="text-gray-700 mb-6 line-clamp-2">
                        {event.description}
                      </p>

                      <div className="space-y-4">
                        <div className="grid grid-cols-2 gap-4">
                          <div className="flex items-center gap-2">
                            <svg className="w-5 h-5 text-blue-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                            </svg>
                            <span className="text-gray-700">{formatDate(event.date)}</span>
                          </div>
                          <div className="flex items-center gap-2">
                            <svg className="w-5 h-5 text-blue-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                            </svg>
                            <span className="text-gray-700">{event.time}</span>
                          </div>
                        </div>

                        <div className="flex items-center gap-2">
                          <svg className="w-5 h-5 text-blue-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                          </svg>
                          <span className="text-gray-700">
                            {event.location === 'Virtual Event' ? (
                              <span className="text-blue-600 font-medium">Virtual Event</span>
                            ) : (
                              event.location
                            )}
                          </span>
                        </div>

                        {/* Tags */}
                        <div className="flex flex-wrap gap-2">
                          {event.tags.map((tag, index) => (
                            <span
                              key={index}
                              className="px-2 py-1 bg-blue-50 text-blue-600 text-xs font-medium rounded"
                            >
                              {tag}
                            </span>
                          ))}
                        </div>

                        <div className="flex items-center justify-between pt-4 border-t border-gray-100">
                          <div className="flex items-center gap-4">
                            <div className="flex items-center gap-2">
                              <svg className="w-5 h-5 text-blue-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197m13 0A9 9 0 008 3a9 9 0 00-6 12" />
                              </svg>
                              <span className="text-sm text-gray-700">
                                {event.attendees}/{event.maxAttendees} attending
                              </span>
                            </div>
                            <div className="w-32">
                              <div className="h-2 bg-gray-200 rounded-full overflow-hidden">
                                <div 
                                  className="h-full bg-green-500 rounded-full"
                                  style={{ width: `${getAttendancePercentage(event.attendees, event.maxAttendees)}%` }}
                                ></div>
                              </div>
                            </div>
                          </div>

                          <div className="flex gap-3">
                            {event.virtualLink ? (
                              <>
                                <a
                                  href={event.virtualLink}
                                  target="_blank"
                                  rel="noopener noreferrer"
                                  className="px-4 py-2 bg-blue-600 text-white font-medium rounded-lg hover:bg-blue-700 transition-colors"
                                >
                                  Join Virtually
                                </a>
                                <button className="px-4 py-2 border border-blue-600 text-blue-600 font-medium rounded-lg hover:bg-blue-50 transition-colors">
                                  Remind Me
                                </button>
                              </>
                            ) : (
                              <button className="px-4 py-2 bg-blue-600 text-white font-medium rounded-lg hover:bg-blue-700 transition-colors">
                                Register Now
                              </button>
                            )}
                          </div>
                        </div>
                      </div>
                    </div>
                  </motion.div>
                ))}
            </div>
          ) : (
            <div className="text-center py-12 bg-white rounded-xl border border-blue-100">
              <div className="w-20 h-20 mx-auto mb-6 bg-blue-100 rounded-full flex items-center justify-center">
                <svg className="w-10 h-10 text-blue-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                </svg>
              </div>
              <h3 className="text-2xl font-bold text-blue-950 mb-3">No Upcoming Events</h3>
              <p className="text-blue-600 max-w-md mx-auto mb-8">
                There are currently no scheduled events in this category. Check back soon for updates!
              </p>
              <button
                onClick={() => setSelectedType('all')}
                className="px-6 py-3 bg-linear-to-r from-blue-600 to-blue-700 text-white font-medium rounded-full hover:from-blue-700 hover:to-blue-800 transition-all duration-300"
              >
                View All Events
              </button>
            </div>
          )}
        </div>

        {/* Past Events */}
        {pastEvents.length > 0 && selectedType === 'all' && (
          <div>
            <div className="flex items-center justify-between mb-8">
              <h2 className="text-2xl font-bold text-blue-950">Past Events</h2>
              <span className="text-gray-600">
                {pastEvents.length} Completed Events
              </span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {pastEvents.slice(0, 3).map((event) => (
                <div
                  key={event.id}
                  className="bg-gray-50 rounded-xl border border-gray-200 p-6"
                >
                  <div className="flex items-center justify-between mb-4">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-lg bg-gray-300 flex items-center justify-center text-gray-600 text-xl">
                        {getEventIcon(event.type)}
                      </div>
                      <div>
                        <span className="px-2 py-1 bg-gray-200 text-gray-700 text-xs font-medium rounded">
                          Completed
                        </span>
                      </div>
                    </div>
                  </div>

                  <h3 className="font-bold text-gray-800 mb-2 line-clamp-2">
                    {event.title}
                  </h3>

                  <div className="space-y-2 mb-4">
                    <div className="flex items-center gap-2 text-sm text-gray-600">
                      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                      </svg>
                      {formatDate(event.date)}
                    </div>
                    <div className="flex items-center gap-2 text-sm text-gray-600">
                      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                      </svg>
                      {event.location}
                    </div>
                  </div>

                  <div className="flex items-center justify-between">
                    <div className="text-sm text-gray-600">
                      {event.attendees} attended
                    </div>
                    <button className="px-3 py-1 border border-gray-300 text-gray-700 text-sm font-medium rounded-lg hover:bg-gray-100 transition-colors">
                      View Materials
                    </button>
                  </div>
                </div>
              ))}
            </div>

            {pastEvents.length > 3 && (
              <div className="text-center mt-8">
                <Link
                  href="/news/events/archive"
                  className="inline-flex items-center gap-2 px-6 py-3 bg-white text-blue-600 font-medium rounded-full border border-blue-300 hover:bg-blue-50 transition-all duration-300"
                >
                  View All Past Events
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M14 5l7 7m0 0l-7 7m7-7H3" />
                  </svg>
                </Link>
              </div>
            )}
          </div>
        )}

        {/* Call to Action */}
        <div className="mt-16 bg-linear-to-r from-blue-50 to-blue-100 rounded-2xl p-8 md:p-12">
          <div className="max-w-3xl mx-auto text-center">
            <div className="w-16 h-16 mx-auto mb-6 bg-linear-to-r from-blue-600 to-blue-700 rounded-full flex items-center justify-center">
              <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M11 5.882V19.24a1.76 1.76 0 01-3.417.592l-2.147-6.15M18 13a3 3 0 100-6M5.436 13.683A4.001 4.001 0 017 6h1.832c4.1 0 7.625-1.234 9.168-3v14c-1.543-1.766-5.067-3-9.168-3H7a3.988 3.988 0 01-1.564-.317z" />
              </svg>
            </div>
            
            <h2 className="text-3xl font-bold text-blue-950 mb-4">
              Suggest a Workshop Topic
            </h2>
            
            <p className="text-blue-700 text-lg mb-8">
              Is there a specific retirement topic you'd like us to cover? 
              Let us know what workshops or webinars would be most helpful for your planning.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                href="/contact/suggestion"
                className="px-8 py-4 bg-linear-to-r from-blue-600 to-blue-700 text-white font-medium rounded-full hover:from-blue-700 hover:to-blue-800 transition-all duration-300"
              >
                Suggest a Topic
              </Link>
              <Link
                href="/contact"
                className="px-8 py-4 bg-white text-blue-700 font-medium rounded-full border border-blue-300 hover:bg-blue-50 transition-all duration-300"
              >
                Contact Event Team
              </Link>
            </div>
          </div>
        </div>

        {/* Calendar View Note */}
        <div className="mt-12 text-center">
          <div className="inline-flex items-center gap-3 px-6 py-4 bg-white rounded-xl border border-blue-200 shadow-sm">
            <svg className="w-6 h-6 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
            </svg>
            <div className="text-left">
              <p className="font-medium text-blue-950">Prefer a calendar view?</p>
              <p className="text-sm text-blue-600">
                Sync all events with your personal calendar using our iCal feed.
              </p>
            </div>
            <button className="px-4 py-2 bg-blue-50 text-blue-700 font-medium rounded-lg hover:bg-blue-100 transition-colors">
              Get Calendar Link
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default NewsEventsPage;