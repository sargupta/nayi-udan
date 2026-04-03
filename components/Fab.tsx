
import React, { useState } from 'react';
import { useData } from '../context/DataContext';
import { Student, COUNTRY_TO_CONTINENT } from '../types';

type ModalType = 'none' | 'addStudent' | 'createEvent' | 'sendNotification';

interface StudentFormState {
    fullName: string;
    email: string;
    mobile: string;
    currentAddress: string;
    qualification: string;
    previousUniversity: string;
    destinationCountry: string;
    destinationState: string;
    destinationCity: string;
    destinationUniversity: string;
    course: string;
    parentName: string;
    parentMobile: string;
    supportNeeded: string;
    referredBy: string;
}

const emptyStudentForm: StudentFormState = {
    fullName: '', email: '', mobile: '', currentAddress: '',
    qualification: '', previousUniversity: '',
    destinationCountry: '', destinationState: '', destinationCity: '',
    destinationUniversity: '', course: '',
    parentName: '', parentMobile: '', supportNeeded: '', referredBy: '',
};

const Fab: React.FC = () => {
    const [isOpen, setIsOpen] = useState(false);
    const [activeModal, setActiveModal] = useState<ModalType>('none');
    const { addStudent } = useData();

    const [studentForm, setStudentForm] = useState<StudentFormState>(emptyStudentForm);
    const [eventForm, setEventForm] = useState({ title: '', date: '', desc: '' });
    const [notifForm, setNotifForm] = useState({ title: '', message: '' });

    const closeModal = () => {
        setActiveModal('none');
        setIsOpen(false);
    };

    const handleAddStudent = async (e: React.FormEvent) => {
        e.preventDefault();
        const continent = COUNTRY_TO_CONTINENT[studentForm.destinationCountry] || 'Unknown';

        await addStudent({
            fullName: studentForm.fullName || 'Unknown',
            email: studentForm.email || '',
            mobile: studentForm.mobile || '',
            hasWhatsapp: false,
            currentAddress: studentForm.currentAddress || '',
            homeCity: '',
            homeState: '',
            qualification: studentForm.qualification || '',
            previousUniversity: studentForm.previousUniversity || '',
            previousCollege: '',
            destination: {
                continent,
                country: studentForm.destinationCountry || 'Undecided',
                state: studentForm.destinationState || '',
                city: studentForm.destinationCity || '',
                university: studentForm.destinationUniversity || '',
                course: studentForm.course || '',
            },
            org: {
                vibhaagId: 'vibhaag-bangalore',
                vibhaagName: 'Bangalore',
                prantId: 'prant-karnataka',
                prantName: 'Karnataka',
                prakhandId: 'prakhand-bangalore-south',
                prakhandName: 'Bangalore South',
            },
            parent: {
                name: studentForm.parentName || '',
                mobile: studentForm.parentMobile || '',
                email: '',
                hasWhatsapp: false,
            },
            parentAddress: '',
            mother: { name: '', mobile: '', email: '', hasWhatsapp: false },
            meta: {
                inCharge: 'Admin',
                referredBy: studentForm.referredBy || 'Web Form',
                supportNeeded: studentForm.supportNeeded || '',
                previousAssociation: '',
                parentAssociation: '',
                notesStudent: '',
                notesParent: '',
                createdAt: new Date().toISOString(),
            },
        } as Omit<Student, 'id'>);

        alert(`Student "${studentForm.fullName}" added successfully.`);
        setStudentForm(emptyStudentForm);
        closeModal();
    };

    const handleCreateEvent = (e: React.FormEvent) => {
        e.preventDefault();
        alert('Event created successfully!');
        setEventForm({ title: '', date: '', desc: '' });
        closeModal();
    };

    const handleSendNotification = (e: React.FormEvent) => {
        e.preventDefault();
        alert('Notification sent successfully!');
        setNotifForm({ title: '', message: '' });
        closeModal();
    };

    const updateForm = (field: keyof StudentFormState, value: string) => {
        setStudentForm(prev => ({ ...prev, [field]: value }));
    };

    return (
        <>
            {activeModal !== 'none' && (
                <div className="fixed inset-0 bg-black bg-opacity-50 z-[60] flex items-center justify-center p-4">
                    <div className={`bg-white rounded-lg shadow-xl w-full ${activeModal === 'addStudent' ? 'max-w-3xl' : 'max-w-lg'} overflow-hidden flex flex-col max-h-[90vh]`}>
                        <div className="px-6 py-4 border-b border-gray-200 flex justify-between items-center flex-shrink-0">
                            <h3 className="text-lg font-semibold text-gray-800">
                                {activeModal === 'addStudent' && 'Add Student Data'}
                                {activeModal === 'createEvent' && 'Create Event'}
                                {activeModal === 'sendNotification' && 'Send Notification'}
                            </h3>
                            <button onClick={closeModal} className="text-gray-500 hover:text-gray-700">
                                <span className="material-symbols-outlined">close</span>
                            </button>
                        </div>

                        <div className="p-6 overflow-y-auto custom-scrollbar">
                            {activeModal === 'addStudent' && (
                                <form onSubmit={handleAddStudent} className="space-y-6">
                                    <div>
                                        <h4 className="text-sm font-semibold text-[#FF9933] uppercase tracking-wider mb-3 border-b border-gray-100 pb-2">Personal Details</h4>
                                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                            <div>
                                                <label className="block text-xs font-medium text-gray-700 mb-1">Full Name *</label>
                                                <input required type="text" className="w-full border border-gray-300 rounded-md p-2 text-sm focus:ring-[#FF9933] focus:border-[#FF9933]"
                                                    value={studentForm.fullName} onChange={e => updateForm('fullName', e.target.value)} />
                                            </div>
                                            <div>
                                                <label className="block text-xs font-medium text-gray-700 mb-1">Mobile Number *</label>
                                                <input required type="tel" className="w-full border border-gray-300 rounded-md p-2 text-sm focus:ring-[#FF9933] focus:border-[#FF9933]"
                                                    value={studentForm.mobile} onChange={e => updateForm('mobile', e.target.value)} />
                                            </div>
                                            <div>
                                                <label className="block text-xs font-medium text-gray-700 mb-1">Email Address *</label>
                                                <input required type="email" className="w-full border border-gray-300 rounded-md p-2 text-sm focus:ring-[#FF9933] focus:border-[#FF9933]"
                                                    value={studentForm.email} onChange={e => updateForm('email', e.target.value)} />
                                            </div>
                                            <div>
                                                <label className="block text-xs font-medium text-gray-700 mb-1">Current Address</label>
                                                <input type="text" className="w-full border border-gray-300 rounded-md p-2 text-sm focus:ring-[#FF9933] focus:border-[#FF9933]"
                                                    value={studentForm.currentAddress} onChange={e => updateForm('currentAddress', e.target.value)} />
                                            </div>
                                        </div>
                                    </div>

                                    <div>
                                        <h4 className="text-sm font-semibold text-[#FF9933] uppercase tracking-wider mb-3 border-b border-gray-100 pb-2">Education & Destination</h4>
                                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                            <div>
                                                <label className="block text-xs font-medium text-gray-700 mb-1">Previous Qualification</label>
                                                <input type="text" className="w-full border border-gray-300 rounded-md p-2 text-sm focus:ring-[#FF9933] focus:border-[#FF9933]"
                                                    value={studentForm.qualification} onChange={e => updateForm('qualification', e.target.value)} />
                                            </div>
                                            <div>
                                                <label className="block text-xs font-medium text-gray-700 mb-1">Previous University</label>
                                                <input type="text" className="w-full border border-gray-300 rounded-md p-2 text-sm focus:ring-[#FF9933] focus:border-[#FF9933]"
                                                    value={studentForm.previousUniversity} onChange={e => updateForm('previousUniversity', e.target.value)} />
                                            </div>
                                            <div>
                                                <label className="block text-xs font-medium text-gray-700 mb-1">Destination Country *</label>
                                                <input required type="text" className="w-full border border-gray-300 rounded-md p-2 text-sm focus:ring-[#FF9933] focus:border-[#FF9933]"
                                                    value={studentForm.destinationCountry} onChange={e => updateForm('destinationCountry', e.target.value)} />
                                            </div>
                                            <div>
                                                <label className="block text-xs font-medium text-gray-700 mb-1">Destination State</label>
                                                <input type="text" className="w-full border border-gray-300 rounded-md p-2 text-sm focus:ring-[#FF9933] focus:border-[#FF9933]"
                                                    value={studentForm.destinationState} onChange={e => updateForm('destinationState', e.target.value)} />
                                            </div>
                                            <div>
                                                <label className="block text-xs font-medium text-gray-700 mb-1">Destination City</label>
                                                <input type="text" className="w-full border border-gray-300 rounded-md p-2 text-sm focus:ring-[#FF9933] focus:border-[#FF9933]"
                                                    value={studentForm.destinationCity} onChange={e => updateForm('destinationCity', e.target.value)} />
                                            </div>
                                            <div>
                                                <label className="block text-xs font-medium text-gray-700 mb-1">Destination University *</label>
                                                <input required type="text" className="w-full border border-gray-300 rounded-md p-2 text-sm focus:ring-[#FF9933] focus:border-[#FF9933]"
                                                    value={studentForm.destinationUniversity} onChange={e => updateForm('destinationUniversity', e.target.value)} />
                                            </div>
                                            <div className="md:col-span-2">
                                                <label className="block text-xs font-medium text-gray-700 mb-1">Course Enrolled *</label>
                                                <input required type="text" className="w-full border border-gray-300 rounded-md p-2 text-sm focus:ring-[#FF9933] focus:border-[#FF9933]"
                                                    value={studentForm.course} onChange={e => updateForm('course', e.target.value)} />
                                            </div>
                                        </div>
                                    </div>

                                    <div>
                                        <h4 className="text-sm font-semibold text-[#FF9933] uppercase tracking-wider mb-3 border-b border-gray-100 pb-2">Family & Support</h4>
                                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                            <div>
                                                <label className="block text-xs font-medium text-gray-700 mb-1">Parent Name</label>
                                                <input type="text" className="w-full border border-gray-300 rounded-md p-2 text-sm focus:ring-[#FF9933] focus:border-[#FF9933]"
                                                    value={studentForm.parentName} onChange={e => updateForm('parentName', e.target.value)} />
                                            </div>
                                            <div>
                                                <label className="block text-xs font-medium text-gray-700 mb-1">Parent Mobile</label>
                                                <input type="tel" className="w-full border border-gray-300 rounded-md p-2 text-sm focus:ring-[#FF9933] focus:border-[#FF9933]"
                                                    value={studentForm.parentMobile} onChange={e => updateForm('parentMobile', e.target.value)} />
                                            </div>
                                            <div>
                                                <label className="block text-xs font-medium text-gray-700 mb-1">Support Needed</label>
                                                <input type="text" className="w-full border border-gray-300 rounded-md p-2 text-sm focus:ring-[#FF9933] focus:border-[#FF9933]"
                                                    value={studentForm.supportNeeded} onChange={e => updateForm('supportNeeded', e.target.value)} />
                                            </div>
                                            <div>
                                                <label className="block text-xs font-medium text-gray-700 mb-1">Referred By</label>
                                                <input type="text" className="w-full border border-gray-300 rounded-md p-2 text-sm focus:ring-[#FF9933] focus:border-[#FF9933]"
                                                    value={studentForm.referredBy} onChange={e => updateForm('referredBy', e.target.value)} />
                                            </div>
                                        </div>
                                    </div>

                                    <div className="pt-4 flex justify-end space-x-3 sticky bottom-0 bg-white border-t border-gray-100 mt-6">
                                        <button type="button" onClick={closeModal} className="px-4 py-2 text-gray-700 hover:bg-gray-100 rounded-md text-sm font-medium">Cancel</button>
                                        <button type="submit" className="px-6 py-2 bg-[#FF9933] text-white rounded-md hover:bg-[#e68a00] text-sm font-medium shadow-sm">Submit Request</button>
                                    </div>
                                </form>
                            )}

                            {activeModal === 'createEvent' && (
                                <form onSubmit={handleCreateEvent} className="space-y-4">
                                    <div>
                                        <label className="block text-sm font-medium text-gray-700">Event Title</label>
                                        <input required type="text" className="mt-1 w-full border border-gray-300 rounded-md p-2 focus:ring-[#FF9933] focus:border-[#FF9933]"
                                            value={eventForm.title} onChange={e => setEventForm({ ...eventForm, title: e.target.value })} />
                                    </div>
                                    <div>
                                        <label className="block text-sm font-medium text-gray-700">Date</label>
                                        <input required type="date" className="mt-1 w-full border border-gray-300 rounded-md p-2"
                                            value={eventForm.date} onChange={e => setEventForm({ ...eventForm, date: e.target.value })} />
                                    </div>
                                    <div>
                                        <label className="block text-sm font-medium text-gray-700">Description</label>
                                        <textarea required className="mt-1 w-full border border-gray-300 rounded-md p-2" rows={3}
                                            value={eventForm.desc} onChange={e => setEventForm({ ...eventForm, desc: e.target.value })} />
                                    </div>
                                    <div className="pt-4 flex justify-end space-x-3">
                                        <button type="button" onClick={closeModal} className="px-4 py-2 text-gray-700 hover:bg-gray-100 rounded-md">Cancel</button>
                                        <button type="submit" className="px-4 py-2 bg-[#FF9933] text-white rounded-md hover:bg-[#e68a00]">Create Event</button>
                                    </div>
                                </form>
                            )}

                            {activeModal === 'sendNotification' && (
                                <form onSubmit={handleSendNotification} className="space-y-4">
                                    <div>
                                        <label className="block text-sm font-medium text-gray-700">Title</label>
                                        <input required type="text" className="mt-1 w-full border border-gray-300 rounded-md p-2 focus:ring-[#FF9933] focus:border-[#FF9933]"
                                            value={notifForm.title} onChange={e => setNotifForm({ ...notifForm, title: e.target.value })} />
                                    </div>
                                    <div>
                                        <label className="block text-sm font-medium text-gray-700">Message</label>
                                        <textarea required className="mt-1 w-full border border-gray-300 rounded-md p-2" rows={4}
                                            value={notifForm.message} onChange={e => setNotifForm({ ...notifForm, message: e.target.value })} />
                                    </div>
                                    <div>
                                        <label className="block text-sm font-medium text-gray-700">Target Audience</label>
                                        <select className="mt-1 w-full border border-gray-300 rounded-md p-2">
                                            <option>All Students</option>
                                            <option>USA Bound</option>
                                            <option>Europe Bound</option>
                                            <option>Prakhand Pramukhs Only</option>
                                        </select>
                                    </div>
                                    <div className="pt-4 flex justify-end space-x-3">
                                        <button type="button" onClick={closeModal} className="px-4 py-2 text-gray-700 hover:bg-gray-100 rounded-md">Cancel</button>
                                        <button type="submit" className="px-4 py-2 bg-[#FF9933] text-white rounded-md hover:bg-[#e68a00]">Send</button>
                                    </div>
                                </form>
                            )}
                        </div>
                    </div>
                </div>
            )}

            {/* FAB */}
            <div className="fixed bottom-8 right-8 z-50">
                <div className="flex flex-col items-end">
                    {isOpen && (
                        <div className="flex flex-col items-end mb-4 space-y-3">
                            <div className="flex items-center space-x-3 mr-1">
                                <span className="text-sm bg-white shadow-md px-3 py-1.5 rounded-lg text-gray-700 font-medium whitespace-nowrap">Add Student Data</span>
                                <button
                                    className="bg-white text-[#FF9933] w-12 h-12 rounded-full shadow-lg flex items-center justify-center hover:bg-gray-50 transition-colors"
                                    onClick={() => setActiveModal('addStudent')}
                                >
                                    <span className="material-symbols-outlined">person_add</span>
                                </button>
                            </div>
                            <div className="flex items-center space-x-3 mr-1">
                                <span className="text-sm bg-white shadow-md px-3 py-1.5 rounded-lg text-gray-700 font-medium whitespace-nowrap">Create Event</span>
                                <button
                                    className="bg-white text-gray-700 w-12 h-12 rounded-full shadow-lg flex items-center justify-center hover:bg-gray-50 transition-colors"
                                    onClick={() => setActiveModal('createEvent')}
                                >
                                    <span className="material-symbols-outlined">event</span>
                                </button>
                            </div>
                            <div className="flex items-center space-x-3 mr-1">
                                <span className="text-sm bg-white shadow-md px-3 py-1.5 rounded-lg text-gray-700 font-medium whitespace-nowrap">Send Notification</span>
                                <button
                                    className="bg-white text-gray-700 w-12 h-12 rounded-full shadow-lg flex items-center justify-center hover:bg-gray-50 transition-colors"
                                    onClick={() => setActiveModal('sendNotification')}
                                >
                                    <span className="material-symbols-outlined">campaign</span>
                                </button>
                            </div>
                        </div>
                    )}
                    <button
                        onClick={() => setIsOpen(!isOpen)}
                        className="bg-[#FF9933] text-white w-14 h-14 md:w-16 md:h-16 rounded-full shadow-lg flex items-center justify-center hover:bg-[#e68a00] transition-transform duration-200"
                        style={{ transform: isOpen ? 'rotate(45deg)' : 'rotate(0)' }}
                    >
                        <span className="material-symbols-outlined text-3xl">add</span>
                    </button>
                </div>
            </div>
        </>
    );
};

export default Fab;
