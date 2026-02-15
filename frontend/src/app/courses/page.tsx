'use client';

import Navbar from '@/components/Navbar';
import Link from 'next/link';

const MOCK_COURSES = [
    {
        id: 1,
        title: 'German for Beginners (A1)',
        description: 'Start your journey with the basics of German grammar and vocabulary.',
        level: 'Beginner',
        price: 499,
        thumbnail: 'https://images.unsplash.com/photo-1527433216304-52541459a4b2?auto=format&fit=crop&q=80&w=800',
        lessons: 12
    },
    {
        id: 2,
        title: 'Intermediate Conversational German',
        description: 'Improve your speaking skills and learn to communicate in daily situations.',
        level: 'Intermediate',
        price: 999,
        thumbnail: 'https://images.unsplash.com/photo-1550782290-73599eb9e3d9?auto=format&fit=crop&q=80&w=800',
        lessons: 24
    },
    {
        id: 3,
        title: 'Advanced Business German',
        description: 'Perfect for professionals looking to work in German-speaking environments.',
        level: 'Advanced',
        price: 1499,
        thumbnail: 'https://images.unsplash.com/photo-1434030216411-0b793f4b4173?auto=format&fit=crop&q=80&w=800',
        lessons: 30
    }
];

export default function CoursesPage() {
    return (
        <div className="min-h-screen bg-gray-50">
            <Navbar />

            <main className="max-w-7xl mx-auto py-12 px-4 sm:px-6 lg:px-8">
                <div className="mb-10">
                    <h1 className="text-3xl font-bold text-gray-900">Available Courses</h1>
                    <p className="mt-2 text-gray-600 font-medium">Choose a course to start your German learning journey.</p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {MOCK_COURSES.map((course) => (
                        <div key={course.id} className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden hover:shadow-md transition group">
                            <div className="h-48 overflow-hidden relative">
                                <img
                                    src={course.thumbnail}
                                    alt={course.title}
                                    className="w-full h-full object-cover group-hover:scale-105 transition duration-500"
                                />
                                <div className="absolute top-4 right-4 bg-white/90 backdrop-blur px-3 py-1 rounded-full text-xs font-bold text-blue-600 shadow-sm">
                                    {course.level}
                                </div>
                            </div>

                            <div className="p-6">
                                <h3 className="text-xl font-bold text-gray-900 mb-2">{course.title}</h3>
                                <p className="text-gray-600 text-sm line-clamp-2 mb-4">
                                    {course.description}
                                </p>

                                <div className="flex items-center justify-between mt-auto">
                                    <div className="text-blue-600 font-black text-xl">
                                        ₹{course.price}
                                    </div>
                                    <div className="text-xs text-gray-400 font-medium uppercase tracking-wider">
                                        {course.lessons} Lessons
                                    </div>
                                </div>

                                <div className="mt-6">
                                    <Link
                                        href={`/courses/${course.id}`}
                                        className="block w-full text-center py-3 bg-blue-600 text-white rounded-xl font-bold hover:bg-blue-700 transition"
                                    >
                                        View Details
                                    </Link>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>

                {/* Coming Soon Placement */}
                <div className="mt-20 p-8 bg-blue-50 rounded-2xl border border-blue-100 text-center">
                    <h2 className="text-2xl font-bold text-blue-900 mb-2">More Courses Coming Soon!</h2>
                    <p className="text-blue-700">We're constantly adding new content to help you learn faster.</p>
                    <div className="mt-6 inline-flex items-center px-4 py-2 bg-blue-200 text-blue-800 rounded-full text-sm font-bold animate-pulse">
                        Upcoming: Exam Preparation C1
                    </div>
                </div>
            </main>
        </div>
    );
}
