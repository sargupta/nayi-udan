
import React, { useState, useMemo } from 'react';
import { useParams, Link } from 'react-router-dom';
import { useData } from '../context/DataContext';
import Avatar from '../components/Avatar';

type Tab = 'details' | 'notes' | 'communication';

const DetailCard: React.FC<{ title: string; children: React.ReactNode }> = ({ title, children }) => (
    <div className="bg-white p-6 rounded-lg shadow-md">
        <h4 className="text-md font-semibold text-gray-700 mb-4 border-b pb-2">{title}</h4>
        <div className="space-y-4">{children}</div>
    </div>
);

const DetailItem: React.FC<{ label: string; value: string | React.ReactNode }> = ({ label, value }) => (
    <div>
        <p className="text-xs text-gray-500">{label}</p>
        <p className="text-md text-gray-800">{value}</p>
    </div>
);

const StudentProfilePage: React.FC = () => {
    const { studentId } = useParams<{ studentId: string }>();
    const { students } = useData();
    const [activeTab, setActiveTab] = useState<Tab>('details');

    const student = useMemo(() => {
        return students.find(s => s.id === studentId);
    }, [studentId, students]);

    if (!student) {
        return <div>Student not found.</div>;
    }

    const TabButton: React.FC<{ tabId: Tab; label: string }> = ({ tabId, label }) => (
        <button
            onClick={() => setActiveTab(tabId)}
            className={`px-4 py-2 rounded-t-lg font-medium text-sm ${
                activeTab === tabId ? 'bg-white text-[#1A73E8] border-b-2 border-[#1A73E8]' : 'bg-transparent text-gray-500 hover:bg-gray-200'
            }`}
        >
            {label}
        </button>
    );

    const contactValue = (contact: string, hasWhatsapp?: boolean) => (
        <span className="flex items-center">
            {contact}
            {hasWhatsapp && (
                <span className="ml-2 text-green-500" title="Available on WhatsApp">
                    <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" fill="currentColor" viewBox="0 0 16 16">
                        <path d="M13.601 2.326A7.854 7.854 0 0 0 7.994 0C3.627 0 .068 3.558.064 7.926c0 1.399.366 2.76 1.057 3.965L0 16l4.204-1.102a7.933 7.933 0 0 0 3.79.965h.004c4.368 0 7.926-3.558 7.93-7.93A7.898 7.898 0 0 0 13.6 2.326zM7.994 14.521a6.573 6.573 0 0 1-3.356-.92l-.24-.144-2.494.654.666-2.433-.156-.251a6.56 6.56 0 0 1-1.007-3.505c0-3.626 2.957-6.584 6.591-6.584a6.56 6.56 0 0 1 4.66 1.931 6.557 6.557 0 0 1 1.928 4.66c-.004 3.639-2.961 6.592-6.592 6.592zm3.615-4.934c-.197-.099-1.17-.578-1.353-.646-.182-.065-.315-.099-.445.099-.133.197-.513.646-.627.775-.114.133-.232.148-.43.05-.197-.1-.836-.308-1.592-.985-.59-.525-.985-1.175-1.103-1.372-.114-.198-.011-.304.088-.403.087-.088.197-.232.296-.346.1-.114.133-.198.198-.33.065-.134.034-.248-.015-.347-.05-.099-.445-1.076-.612-1.47-.16-.389-.323-.335-.445-.34-.114-.007-.247-.007-.38-.007a.729.729 0 0 0-.529.247c-.182.198-.691.677-.691 1.654 0 .977.71 1.916.81 2.049.098.133 1.394 2.132 3.383 2.992.47.205.84.326 1.129.418.475.152.904.129 1.246.08.38-.058 1.171-.48 1.338-.943.164-.464.164-.86.114-.943-.049-.084-.182-.133-.38-.232z"/>
                    </svg>
                </span>
            )}
        </span>
    );

    return (
        <div className="space-y-6">
            <div className="flex items-center text-sm text-gray-500">
                <Link to="/" className="hover:underline">Home</Link>
                <span className="material-symbols-outlined text-sm mx-1">chevron_right</span>
                <Link to={`/country/${student.destination.country}`} className="hover:underline">{student.destination.country} Dashboard</Link>
                <span className="material-symbols-outlined text-sm mx-1">chevron_right</span>
                <span className="font-medium text-gray-700">{student.fullName}</span>
            </div>

            {/* Profile Header */}
            <div className="bg-white p-6 rounded-lg shadow-md flex flex-col md:flex-row items-center gap-6">
                <Avatar name={student.fullName} size="lg" />
                <div className="flex-grow text-center md:text-left">
                    <h2 className="text-3xl font-bold text-gray-800">{student.fullName}</h2>
                    <p className="text-gray-500">Student ID: {student.id}</p>
                    <p className="text-sm text-gray-500 mt-1">Application Date: {student.meta.createdAt}</p>
                </div>
                <div className="flex space-x-2">
                    <button className="flex items-center space-x-1 px-4 py-2 text-sm bg-white border border-gray-300 rounded-full hover:bg-gray-100">
                        <span className="material-symbols-outlined text-base">add_comment</span>
                        <span>Add Note</span>
                    </button>
                    <button className="flex items-center space-x-1 px-4 py-2 text-sm bg-[#1A73E8] text-white rounded-full hover:bg-[#155ab6]">
                        <span className="material-symbols-outlined text-base">send</span>
                        <span>Send Message</span>
                    </button>
                </div>
            </div>

            {/* Tabbed Interface */}
            <div>
                <div className="border-b border-gray-200">
                    <nav className="-mb-px flex space-x-4">
                        <TabButton tabId="details" label="Personal & Academic Details" />
                        <TabButton tabId="notes" label="Support & Notes" />
                        <TabButton tabId="communication" label="Communication Log" />
                    </nav>
                </div>
                <div className="mt-6">
                    {activeTab === 'details' && (
                        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                            <DetailCard title="Contact Information">
                                <DetailItem label="Email Address" value={student.email} />
                                <DetailItem label="Mobile Number" value={contactValue(student.mobile, student.hasWhatsapp)} />
                                <DetailItem label="Current Address" value={student.currentAddress} />
                            </DetailCard>
                            <DetailCard title="Father/Guardian Information">
                                <DetailItem label="Name" value={student.parent.name} />
                                <DetailItem label="Email Address" value={student.parent.email || 'N/A'} />
                                <DetailItem label="Mobile Number" value={contactValue(student.parent.mobile, student.parent.hasWhatsapp)} />
                            </DetailCard>
                            <DetailCard title="Mother's Information">
                                <DetailItem label="Name" value={student.mother.name || 'N/A'} />
                                <DetailItem label="Email Address" value={student.mother.email || 'N/A'} />
                                <DetailItem label="Mobile Number" value={contactValue(student.mother.mobile, student.mother.hasWhatsapp)} />
                            </DetailCard>
                            <div className="lg:col-span-3">
                                <DetailCard title="Academic Journey">
                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                        <div>
                                            <p className="text-sm font-semibold text-gray-600 mb-2">Previous</p>
                                            <DetailItem label="University" value={student.previousUniversity} />
                                            <DetailItem label="College" value={student.previousCollege || 'N/A'} />
                                            <DetailItem label="Qualification" value={student.qualification} />
                                            <DetailItem label="Location" value={`${student.homeCity}, ${student.homeState}`} />
                                        </div>
                                        <div>
                                            <p className="text-sm font-semibold text-gray-600 mb-2">Current</p>
                                            <DetailItem label="University" value={student.destination.university} />
                                            <DetailItem label="Course Enrolled" value={student.destination.course} />
                                            <DetailItem label="Location" value={`${student.destination.city}, ${student.destination.state}, ${student.destination.country}`} />
                                        </div>
                                    </div>
                                </DetailCard>
                            </div>
                        </div>
                    )}
                    {activeTab === 'communication' && (
                        <DetailCard title="Communication Log">
                            <ul className="space-y-6">
                                <li className="flex items-start space-x-4">
                                    <div className="bg-purple-100 p-2 rounded-full mt-1">
                                        <span className="material-symbols-outlined text-purple-600">event</span>
                                    </div>
                                    <div>
                                        <p className="font-medium text-gray-800">Invited to "Pre-departure orientation for {student.destination.country}-bound students"</p>
                                        <p className="text-sm text-gray-500">Aug 1, 2024 by Anil Kumar</p>
                                    </div>
                                </li>
                                <li className="flex items-start space-x-4">
                                    <div className="bg-blue-100 p-2 rounded-full mt-1">
                                        <span className="material-symbols-outlined text-blue-600">campaign</span>
                                    </div>
                                    <div>
                                        <p className="font-medium text-gray-800">Received "Visa interview guidance" document</p>
                                        <p className="text-sm text-gray-500">Aug 10, 2024 - Automated Notification</p>
                                    </div>
                                </li>
                            </ul>
                        </DetailCard>
                    )}
                    {activeTab === 'notes' && (
                        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                            <DetailCard title="Support & Administration">
                                <DetailItem label="In Charge" value={student.meta.inCharge} />
                                <DetailItem label="Referred By" value={student.meta.referredBy} />
                                <DetailItem label="Organizational Hierarchy" value={`${student.org.vibhaagName} > ${student.org.prantName} > ${student.org.prakhandName}`} />
                                <DetailItem label="Previous Association" value={student.meta.previousAssociation || 'N/A'} />
                                <DetailItem label="Parent Association" value={student.meta.parentAssociation || 'N/A'} />
                            </DetailCard>
                            <DetailCard title="Notes & Needs">
                                <div>
                                    <p className="text-xs text-gray-500">Support Needed from HSS/VV</p>
                                    <div className="p-3 mt-1 bg-blue-50 border-l-4 border-blue-400 text-sm text-gray-800">
                                        {student.meta.supportNeeded}
                                    </div>
                                </div>
                                <div>
                                    <p className="text-xs text-gray-500">Additional Notes</p>
                                    <div className="p-3 mt-1 bg-yellow-50 border-l-4 border-yellow-400 text-sm text-gray-800">
                                        {student.meta.notesStudent || 'No additional notes from student.'}
                                    </div>
                                </div>
                            </DetailCard>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
};

export default StudentProfilePage;
