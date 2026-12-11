import { useMemo, useState, type FormEvent } from 'react';
import {
  Activity, Bell, BookOpen, Building2, CalendarDays, CheckCircle2, ChevronDown,
  ClipboardCheck, ClipboardList, FileCheck2, FileText, GraduationCap, LayoutDashboard,
  LifeBuoy, Menu, Moon, Search, Settings, ShieldCheck, Sun, Users, Wallet,
  BriefcaseBusiness, Award, FolderCheck, Clock3, UserCheck, X, ChartNoAxesCombined,
  Eye, EyeOff, Mail, LockKeyhole, ArrowRight, Send, Bot
} from 'lucide-react';

type Role = 'Administrator' | 'Principal' | 'Chairman' | 'HOD' | 'Faculty';
type Metric = { label: string; value: string; note: string; icon: typeof Users; trend?: string };
type RecordRow = { primary: string; secondary: string; values: string[]; status: string; tone: 'green'|'blue'|'amber'|'purple' };
type DashboardConfig = {
  eyebrow: string; welcome: string; description: string; metrics: Metric[];
  leftTitle: string; leftSubtitle: string; bars: {label:string;meta:string;value:number}[];
  rightTitle: string; rightSubtitle: string; activity: {title:string;meta:string;tag:string;icon:typeof Activity}[];
  tableTitle: string; tableSubtitle: string; columns: string[]; rows: RecordRow[];
  actions: {label:string;icon:typeof ClipboardList;target:string}[];
};
const workspaces: Record<Role,string[]> = {
  Administrator: ['Overview','Faculty Directory','Departments','Academic Structure','Workload Management','Timetable','Leave & Attendance','Approvals','Faculty Development','Faculty Development Records','Accreditation Criteria','Evidence Repository','Quality Reports','My Documents','Reports','System Settings','ERP Assistant'],
  Principal: ['Overview','Institutional Overview','Department Performance','Approvals','Faculty Development','Accreditation Criteria','Evidence Repository','Quality Reports','Reports','ERP Assistant'],
  Chairman: ['Overview','Institutional Overview','Department Performance','Reports','ERP Assistant'],
  HOD: ['Overview','Department Faculty','Workload Allocation','Timetable','Leave Requests','Teaching Register','Faculty Development','Accreditation Criteria','Evidence Repository','Department Reports','ERP Assistant'],
  Faculty: ['Overview','My Timetable','My Workload','Teaching Register','Leave & Attendance','Faculty Development','Accreditation Criteria','Evidence Repository','My Documents','My Reports','ERP Assistant'],
};
const dashboards: Record<Role,DashboardConfig> = {
  Administrator: {
    eyebrow:'INSTITUTIONAL CONTROL CENTRE', welcome:'Institution overview', description:'A consolidated view of academic operations, staffing and pending institutional actions.',
    metrics:[
      {label:'Total faculty',value:'86',note:'Across 8 departments',icon:Users,trend:'Faculty strength'},
      {label:'Departments',value:'08',note:'Academic departments',icon:Building2},
      {label:'Teaching hours',value:'1,248',note:'Recorded this week',icon:BookOpen,trend:'Weekly total'},
      {label:'Pending approvals',value:'12',note:'Across all workflows',icon:ClipboardCheck,trend:'Needs review'}
    ],
    leftTitle:'Department workload',leftSubtitle:'Weekly teaching hours completion by department',
    bars:[{label:'Information Technology',meta:'18 faculty · 312 assigned hours',value:84},{label:'Computer Science',meta:'16 faculty · 286 assigned hours',value:76},{label:'Commerce',meta:'14 faculty · 241 assigned hours',value:68},{label:'Management Studies',meta:'12 faculty · 198 assigned hours',value:59}],
    rightTitle:'Institutional activity',rightSubtitle:'Recent updates across the college',
    activity:[{title:'Workload submitted',meta:'Information Technology · 10 min ago',tag:'Submitted',icon:ClipboardCheck},{title:'Leave request received',meta:'Computer Science · 35 min ago',tag:'Pending',icon:CalendarDays},{title:'FDP record updated',meta:'Commerce · 1 hour ago',tag:'Updated',icon:Award},{title:'Timetable published',meta:'Management Studies · Yesterday',tag:'Published',icon:BookOpen}],
    tableTitle:'Faculty workload overview',tableSubtitle:'Sample teaching load for the current week',columns:['Faculty member','Department','Assigned','Completed'],
    rows:[
      {primary:'Dr. Meera Shah',secondary:'Faculty ID · SIA-014',values:['Information Technology','16 hrs','14 hrs'],status:'On track',tone:'blue'},
      {primary:'Prof. Arjun Patil',secondary:'Faculty ID · SIA-022',values:['Computer Science','16 hrs','16 hrs'],status:'Completed',tone:'green'},
      {primary:'Ms. Neha Kulkarni',secondary:'Faculty ID · SIA-031',values:['Commerce','16 hrs','12 hrs'],status:'In progress',tone:'blue'},
      {primary:'Mr. Rohan Desai',secondary:'Faculty ID · SIA-046',values:['Management Studies','16 hrs','18 hrs'],status:'Extra hours',tone:'amber'}
    ],
    actions:[{label:'Add faculty member',icon:Users,target:'Faculty Directory'},{label:'Review approvals',icon:ClipboardCheck,target:'Approvals'},{label:'Manage academic year',icon:CalendarDays,target:'Academic Structure'}]
  },
  Principal: {
    eyebrow:'PRINCIPAL / MANAGEMENT',welcome:'College performance',description:'Institution-wide academic health, departmental progress and decisions awaiting management review.',
    metrics:[
      {label:'Active departments',value:'08',note:'All reporting this term',icon:Building2},
      {label:'Faculty strength',value:'86',note:'Current faculty records',icon:Users},
      {label:'Approvals awaiting',value:'05',note:'Principal-level decisions',icon:ClipboardCheck,trend:'Action required'},
      {label:'FDP participation',value:'72%',note:'Faculty participation rate',icon:GraduationCap}
    ],
    leftTitle:'Department performance',leftSubtitle:'Department-wise academic activity snapshot',
    bars:[{label:'Information Technology',meta:'Workload completion · 84%',value:84},{label:'Computer Science',meta:'Workload completion · 76%',value:76},{label:'Commerce',meta:'Workload completion · 68%',value:68},{label:'Management Studies',meta:'Workload completion · 59%',value:59}],
    rightTitle:'Management review queue',rightSubtitle:'Items routed for principal review',
    activity:[{title:'Additional hours approval',meta:'Information Technology · Today',tag:'Review',icon:Clock3},{title:'Faculty development proposal',meta:'Computer Science · Today',tag:'Review',icon:GraduationCap},{title:'Department workload report',meta:'Commerce · Yesterday',tag:'Received',icon:ChartNoAxesCombined},{title:'Leave escalation',meta:'Management Studies · Yesterday',tag:'Review',icon:CalendarDays}],
    tableTitle:'Department summary',tableSubtitle:'High-level status for management review',columns:['Department','HOD / Coordinator','Faculty','Status'],
    rows:[
      {primary:'Information Technology',secondary:'Department',values:['Dr. Meera Shah','18','On track'],status:'On track',tone:'green'},
      {primary:'Computer Science',secondary:'Department',values:['Prof. Arjun Patil','16','Review due'],status:'Review due',tone:'amber'},
      {primary:'Commerce',secondary:'Department',values:['Ms. Neha Kulkarni','14','On track'],status:'On track',tone:'green'},
      {primary:'Management Studies',secondary:'Department',values:['Mr. Rohan Desai','12','Report pending'],status:'Pending',tone:'blue'}
    ],
    actions:[{label:'Review approvals',icon:ClipboardCheck,target:'Approvals'},{label:'Department performance',icon:ChartNoAxesCombined,target:'Department Performance'},{label:'Open reports',icon:FileText,target:'Reports'}]
  },
  Chairman: {
    eyebrow:'CHAIRMAN / GOVERNANCE',welcome:'Institutional governance',description:'Institution-wide strategic oversight, institutional performance and major governance information.',
    metrics:[
      {label:'Active departments',value:'08',note:'All reporting this term',icon:Building2},
      {label:'Faculty strength',value:'86',note:'Current faculty records',icon:Users},
      {label:'Major decisions',value:'05',note:'Institutional decisions',icon:ClipboardCheck,trend:'Action required'},
      {label:'FDP participation',value:'72%',note:'Faculty participation rate',icon:GraduationCap}
    ],
    leftTitle:'Department performance',leftSubtitle:'Department-wise academic activity snapshot',
    bars:[{label:'Information Technology',meta:'Workload completion · 84%',value:84},{label:'Computer Science',meta:'Workload completion · 76%',value:76},{label:'Commerce',meta:'Workload completion · 68%',value:68},{label:'Management Studies',meta:'Workload completion · 59%',value:59}],
    rightTitle:'Institutional overview',rightSubtitle:'Institution-wide priorities and recent updates',
    activity:[{title:'Additional hours approval',meta:'Information Technology · Today',tag:'Review',icon:Clock3},{title:'Faculty development proposal',meta:'Computer Science · Today',tag:'Review',icon:GraduationCap},{title:'Department workload report',meta:'Commerce · Yesterday',tag:'Received',icon:ChartNoAxesCombined},{title:'Leave escalation',meta:'Management Studies · Yesterday',tag:'Review',icon:CalendarDays}],
    tableTitle:'Department summary',tableSubtitle:'High-level status for management review',columns:['Department','HOD / Coordinator','Faculty','Status'],
    rows:[
      {primary:'Information Technology',secondary:'Department',values:['Dr. Meera Shah','18','On track'],status:'On track',tone:'green'},
      {primary:'Computer Science',secondary:'Department',values:['Prof. Arjun Patil','16','Review due'],status:'Review due',tone:'amber'},
      {primary:'Commerce',secondary:'Department',values:['Ms. Neha Kulkarni','14','On track'],status:'On track',tone:'green'},
      {primary:'Management Studies',secondary:'Department',values:['Mr. Rohan Desai','12','Report pending'],status:'Pending',tone:'blue'}
    ],
    actions:[{label:'Institutional overview',icon:ClipboardCheck,target:'Institutional Overview'},{label:'Department performance',icon:ChartNoAxesCombined,target:'Department Performance'},{label:'Open reports',icon:FileText,target:'Reports'}]
  },
  HOD: {
    eyebrow:'HEAD OF DEPARTMENT',welcome:'Department workspace',description:'Monitor your department faculty, teaching allocation, timetable and requests.',
    metrics:[
      {label:'Department faculty',value:'18',note:'Active faculty members',icon:Users},
      {label:'Assigned hours',value:'312',note:'Department weekly total',icon:BookOpen},
      {label:'Timetable coverage',value:'94%',note:'Scheduled teaching slots',icon:CalendarDays},
      {label:'Requests to review',value:'07',note:'Leave and workload items',icon:ClipboardCheck,trend:'Action required'}
    ],
    leftTitle:'Faculty workload distribution',leftSubtitle:'Teaching load progress in your department',
    bars:[{label:'Dr. Meera Shah',meta:'16 assigned · 14 completed hours',value:88},{label:'Prof. Karan Joshi',meta:'16 assigned · 16 completed hours',value:100},{label:'Ms. Priya Nair',meta:'16 assigned · 12 completed hours',value:75},{label:'Mr. Sameer Khan',meta:'16 assigned · 10 completed hours',value:63}],
    rightTitle:'Department requests',rightSubtitle:'Items requiring HOD attention',
    activity:[{title:'Leave request · Priya Nair',meta:'Two working days · Today',tag:'Pending',icon:CalendarDays},{title:'Workload adjustment · Sameer Khan',meta:'Submitted 30 min ago',tag:'Review',icon:BookOpen},{title:'Substitute confirmation',meta:'Tomorrow · Period 3',tag:'Pending',icon:UserCheck},{title:'Teaching register submitted',meta:'Karan Joshi · Yesterday',tag:'Received',icon:ClipboardCheck}],
    tableTitle:'Department faculty',tableSubtitle:'Faculty workload and weekly teaching progress',columns:['Faculty member','Designation','Assigned','Completed'],
    rows:[
      {primary:'Dr. Meera Shah',secondary:'SIA-014',values:['Associate Professor','16 hrs','14 hrs'],status:'On track',tone:'blue'},
      {primary:'Prof. Karan Joshi',secondary:'SIA-018',values:['Assistant Professor','16 hrs','16 hrs'],status:'Completed',tone:'green'},
      {primary:'Ms. Priya Nair',secondary:'SIA-026',values:['Assistant Professor','16 hrs','12 hrs'],status:'In progress',tone:'blue'},
      {primary:'Mr. Sameer Khan',secondary:'SIA-033',values:['Assistant Professor','16 hrs','10 hrs'],status:'Needs update',tone:'amber'}
    ],
    actions:[{label:'Allocate workload',icon:BookOpen,target:'Workload Allocation'},{label:'Review leave requests',icon:CalendarDays,target:'Leave Requests'},{label:'Open timetable',icon:CalendarDays,target:'Timetable'}]
  },
  Faculty: {
    eyebrow:'FACULTY PERSONAL WORKSPACE',welcome:'Your teaching workspace',description:'Your weekly timetable, assigned teaching hours, attendance and professional development.',
    metrics:[
      {label:'Assigned this week',value:'16 hrs',note:'Standard weekly teaching load',icon:BookOpen},
      {label:'Completed hours',value:'14 hrs',note:'2 hours remaining',icon:CheckCircle2},
      {label:'Upcoming classes',value:'04',note:'Next teaching day',icon:CalendarDays},
      {label:'Leave balance',value:'12 days',note:'Illustrative available balance',icon:BriefcaseBusiness}
    ],
    leftTitle:'This week at a glance',leftSubtitle:'Teaching hours completed against assigned hours',
    bars:[{label:'Monday',meta:'IT-301 · 3 teaching hours',value:100},{label:'Tuesday',meta:'IT-302 · 4 teaching hours',value:100},{label:'Wednesday',meta:'IT-303 · 3 teaching hours',value:67},{label:'Thursday',meta:'IT-304 · 4 teaching hours',value:50}],
    rightTitle:'Your upcoming actions',rightSubtitle:'Personal reminders and updates',
    activity:[{title:'Submit teaching register',meta:'Due today · 2 entries remaining',tag:'To do',icon:ClipboardCheck},{title:'Class · Database Management',meta:'Tomorrow · 10:00 AM · Room 204',tag:'Upcoming',icon:CalendarDays},{title:'FDP certificate record',meta:'Last updated yesterday',tag:'Updated',icon:Award},{title:'Leave application status',meta:'Submitted 3 Dec · Casual leave',tag:'Pending',icon:FileCheck2}],
    tableTitle:'Your weekly timetable',tableSubtitle:'Illustrative schedule · Confirm with the official timetable',columns:['Day / time','Subject','Class / room','Session'],
    rows:[
      {primary:'Monday · 09:00',secondary:'Period 1',values:['Database Management','SYBSc IT · 204','Completed'],status:'Completed',tone:'green'},
      {primary:'Tuesday · 11:00',secondary:'Period 3',values:['Web Technologies','FYBSc IT · Lab 2','Completed'],status:'Completed',tone:'green'},
      {primary:'Wednesday · 10:00',secondary:'Period 2',values:['Software Engineering','TYBSc IT · 106','Scheduled'],status:'Upcoming',tone:'blue'},
      {primary:'Thursday · 12:00',secondary:'Period 4',values:['Python Programming','SYBSc IT · Lab 1','Scheduled'],status:'Upcoming',tone:'blue'}
    ],
    actions:[{label:'View my timetable',icon:CalendarDays,target:'My Timetable'},{label:'Update teaching register',icon:ClipboardCheck,target:'Teaching Register'},{label:'Apply for leave',icon:BriefcaseBusiness,target:'Leave & Attendance'}]
  },
};
const allIcons=[LayoutDashboard,Users,Building2,BookOpen,ClipboardList,CalendarDays,Activity,CheckCircle2,FileText,Settings];


type FacultyRecord = { id:string; name:string; email:string; department:string; designation:string; status:'Active'|'On leave'|'Inactive' };
type DepartmentRecord = { id:string; name:string; hod:string; description:string };
type SubjectRecord = { code:string; name:string; program:string; semester:string; credits:string; type:'Theory'|'Practical'|'Tutorial' };
const initialFaculty:FacultyRecord[] = [
  {id:'SIA-014',name:'Dr. Meera Shah',email:'meera.shah@thesiacollege.com',department:'Information Technology',designation:'Associate Professor',status:'Active'},
  {id:'SIA-018',name:'Prof. Karan Joshi',email:'karan.joshi@thesiacollege.com',department:'Information Technology',designation:'Assistant Professor',status:'Active'},
  {id:'SIA-026',name:'Ms. Priya Nair',email:'priya.nair@thesiacollege.com',department:'Information Technology',designation:'Assistant Professor',status:'On leave'},
  {id:'SIA-033',name:'Mr. Sameer Khan',email:'sameer.khan@thesiacollege.com',department:'Computer Science',designation:'Assistant Professor',status:'Active'},
  {id:'SIA-041',name:'Dr. Neha Kulkarni',email:'neha.kulkarni@thesiacollege.com',department:'Commerce',designation:'Associate Professor',status:'Active'}
];
const initialDepartments:DepartmentRecord[] = [
  {id:'DEP-01',name:'Information Technology',hod:'Dr. Meera Shah',description:'B.Sc. Information Technology'},
  {id:'DEP-02',name:'Computer Science',hod:'Mr. Sameer Khan',description:'Computer science programmes'},
  {id:'DEP-03',name:'Commerce',hod:'Dr. Neha Kulkarni',description:'Commerce programmes'},
  {id:'DEP-04',name:'Management Studies',hod:'To be assigned',description:'Management programmes'}
];
const initialSubjects:SubjectRecord[] = [
  {code:'IT-301',name:'Database Management Systems',program:'B.Sc. IT',semester:'Semester 3',credits:'4',type:'Theory'},
  {code:'IT-302',name:'Web Technologies',program:'B.Sc. IT',semester:'Semester 3',credits:'3',type:'Practical'},
  {code:'IT-401',name:'Software Engineering',program:'B.Sc. IT',semester:'Semester 4',credits:'4',type:'Theory'},
  {code:'CS-201',name:'Programming Fundamentals',program:'B.Sc. CS',semester:'Semester 2',credits:'4',type:'Theory'}
];
function readDemo<T,>(key:string,fallback:T):T {
  try { const value=localStorage.getItem(key); return value?JSON.parse(value) as T:fallback; } catch { return fallback; }
}
function ManagementModule({page,role}:{page:string;role:Role}) {
  const [faculty,setFaculty]=useState<FacultyRecord[]>(()=>readDemo('sia-faculty-records',initialFaculty));
  const [departments,setDepartments]=useState<DepartmentRecord[]>(()=>readDemo('sia-departments',initialDepartments));
  const [subjects,setSubjects]=useState<SubjectRecord[]>(()=>readDemo('sia-subjects',initialSubjects));
  const [search,setSearch]=useState('');
  const [editing,setEditing]=useState<string|null>(null);
  const [showFacultyForm,setShowFacultyForm]=useState(false);
  const [facultyForm,setFacultyForm]=useState({name:'',email:'',department:'Information Technology',designation:'Assistant Professor',status:'Active' as FacultyRecord['status']});
  const [departmentForm,setDepartmentForm]=useState({name:'',hod:'',description:''});
  const [subjectForm,setSubjectForm]=useState({code:'',name:'',program:'B.Sc. IT',semester:'Semester 1',credits:'3',type:'Theory' as SubjectRecord['type']});
  const [academicYear,setAcademicYear]=useState('2026–27');
  const [semester,setSemester]=useState('Semester 1');
  const [message,setMessage]=useState('');
  const persistFaculty=(items:FacultyRecord[])=>{setFaculty(items);localStorage.setItem('sia-faculty-records',JSON.stringify(items));};
  const persistDepartments=(items:DepartmentRecord[])=>{setDepartments(items);localStorage.setItem('sia-departments',JSON.stringify(items));};
  const persistSubjects=(items:SubjectRecord[])=>{setSubjects(items);localStorage.setItem('sia-subjects',JSON.stringify(items));};
  const filteredFaculty=faculty.filter(f=>(f.name+' '+f.id+' '+f.department+' '+f.designation).toLowerCase().includes(search.toLowerCase()));
  const isFacultyPage=page==='Faculty Directory'||page==='Department Faculty'||page==='Faculty Records';
  const isDepartmentPage=page==='Departments';
  const isAcademicPage=page==='Academic Structure';
  const title=isFacultyPage?(role==='HOD'?'Department Faculty':'Faculty Directory'):isDepartmentPage?'Departments':'Academic Structure';
  const subtitle=isFacultyPage?'Maintain faculty profiles, department assignments and employment status.':isDepartmentPage?'Organise departments and their Heads of Department.':'Configure academic years, semesters, programmes and subjects.';
  const saveFaculty=(e:FormEvent<HTMLFormElement>)=>{
    e.preventDefault();
    if(role!=='Administrator'){setMessage('Only the Administrator can add or update faculty records.');return;}
    if(!facultyForm.name.trim()||!facultyForm.email.trim())return;
    const record:FacultyRecord={id:editing||'SIA-'+String(Date.now()).slice(-5),...facultyForm};
    persistFaculty(editing?faculty.map(f=>f.id===editing?record:f):[record,...faculty]);
    setEditing(null);setShowFacultyForm(false);setFacultyForm({name:'',email:'',department:departments[0]?.name||'Information Technology',designation:'Assistant Professor',status:'Active'});setMessage('Faculty record saved in this browser.');
  };
  const editFaculty=(f:FacultyRecord)=>{if(role!=='Administrator')return;setEditing(f.id);setFacultyForm({name:f.name,email:f.email,department:f.department,designation:f.designation,status:f.status});setShowFacultyForm(true);setMessage('Editing '+f.id);};
  const saveDepartment=(e:FormEvent<HTMLFormElement>)=>{
    e.preventDefault();if(!departmentForm.name.trim())return;
    persistDepartments([{id:'DEP-'+String(Date.now()).slice(-4),...departmentForm},...departments]);
    setDepartmentForm({name:'',hod:'',description:''});setMessage('Department added in this browser.');
  };
  const saveSubject=(e:FormEvent<HTMLFormElement>)=>{
    e.preventDefault();if(!subjectForm.code.trim()||!subjectForm.name.trim())return;
    persistSubjects([subjectForm,...subjects.filter(s=>s.code!==subjectForm.code)]);setSubjectForm({...subjectForm,code:'',name:''});setMessage('Subject saved in this browser.');
  };
  return <section className="module-page">
    <div className="page-heading"><div><div className="eyebrow">ACADEMIC ADMINISTRATION · {role.toUpperCase()}</div><h1>{title}</h1><p>{subtitle}</p></div>{isFacultyPage&&role==='Administrator'&&<button className="primary" onClick={()=>{setEditing(null);setFacultyForm({name:'',email:'',department:departments[0]?.name||'Information Technology',designation:'Assistant Professor',status:'Active'});setShowFacultyForm(v=>!v)}}><Users size={15}/> Add faculty</button>}</div>
    <div className="notice"><span className="notice-dot"/><div><b>Local demo data</b><small>Changes are saved in this browser only. Secure multi-user storage will be connected during the backend phase.</small></div></div>
    {isFacultyPage&&role!=='Administrator'&&<div className="notice"><span className="notice-dot"/><div><b>View-only faculty directory</b><small>Only the Administrator can add or edit official faculty records. Contact the Administrator if a correction is needed.</small></div></div>}
    {message&&<div className="module-feedback" role="status">{message}</div>}
    {isFacultyPage&&<>
      <div className="module-stats"><article className="kpi"><span>Total faculty</span><strong>{faculty.length}</strong><small>Profiles in this demo</small></article><article className="kpi"><span>Active</span><strong>{faculty.filter(f=>f.status==='Active').length}</strong><small>Currently active</small></article><article className="kpi"><span>Departments</span><strong>{new Set(faculty.map(f=>f.department)).size}</strong><small>With faculty records</small></article></div>
      {showFacultyForm&&role==='Administrator'&&<article className="surface module-form-card"><div className="panel-heading"><div><h3>{editing?'Edit faculty profile':'Add faculty profile'}</h3><p>Enter the staff member's basic institutional details.</p></div><button className="icon-btn" onClick={()=>setShowFacultyForm(false)} aria-label="Close form"><X size={16}/></button></div><form className="module-form" onSubmit={saveFaculty}>
        <label>Full name<input required value={facultyForm.name} onChange={e=>setFacultyForm({...facultyForm,name:e.target.value})} placeholder="e.g. Dr. Asha Patil"/></label>
        <label>College email<input required type="email" value={facultyForm.email} onChange={e=>setFacultyForm({...facultyForm,email:e.target.value})} placeholder="name@thesiacollege.com"/></label>
        <label>Department<select value={facultyForm.department} onChange={e=>setFacultyForm({...facultyForm,department:e.target.value})}>{departments.map(d=><option key={d.id}>{d.name}</option>)}</select></label>
        <label>Designation<select value={facultyForm.designation} onChange={e=>setFacultyForm({...facultyForm,designation:e.target.value})}>{['Assistant Professor','Associate Professor','Professor','Visiting Faculty','Librarian'].map(x=><option key={x}>{x}</option>)}</select></label>
        <label>Status<select value={facultyForm.status} onChange={e=>setFacultyForm({...facultyForm,status:e.target.value as FacultyRecord['status']})}>{['Active','On leave','Inactive'].map(x=><option key={x}>{x}</option>)}</select></label>
        <div className="form-actions"><button type="button" className="secondary" onClick={()=>{setShowFacultyForm(false);setEditing(null)}}>Cancel</button><button className="primary" type="submit">Save faculty</button></div>
      </form></article>}
      <article className="surface"><div className="module-toolbar"><div><h3>Faculty members</h3><p>{filteredFaculty.length} matching records</p></div><label className="module-search"><Search size={15}/><input value={search} onChange={e=>setSearch(e.target.value)} placeholder="Search name, ID or department"/></label></div><div className="table-wrap"><table><thead><tr><th>FACULTY</th><th>DEPARTMENT</th><th>DESIGNATION</th><th>STATUS</th>{role==='Administrator'&&<th>ACTION</th>}</tr></thead><tbody>{filteredFaculty.map(f=><tr key={f.id}><td><b>{f.name}</b><small className="cell-subtitle">{f.id} · {f.email}</small></td><td>{f.department}</td><td>{f.designation}</td><td><span className={'status '+(f.status==='Active'?'green':f.status==='On leave'?'amber':'blue')}>{f.status}</span></td>{role==='Administrator'&&<td><button className="secondary small" onClick={()=>editFaculty(f)}>Edit</button></td>}</tr>)}</tbody></table></div></article>
    </>}
    {isDepartmentPage&&<div className="module-columns"><article className="surface"><div className="panel-heading"><div><h3>Department directory</h3><p>{departments.length} departments configured</p></div><Building2 size={18}/></div><div className="department-cards">{departments.map(d=><div className="department-card" key={d.id}><div className="department-icon"><Building2 size={18}/></div><div><b>{d.name}</b><small>{d.description||'Academic department'}</small><small>HOD: {d.hod||'Not assigned'}</small><small>{faculty.filter(f=>f.department===d.name).length} faculty records</small></div></div>)}</div></article><article className="surface"><div className="panel-heading"><div><h3>Create department</h3><p>Add a department to the academic directory.</p></div></div><form className="module-form one-column" onSubmit={saveDepartment}><label>Department name<input required value={departmentForm.name} onChange={e=>setDepartmentForm({...departmentForm,name:e.target.value})} placeholder="e.g. Mathematics"/></label><label>Head of Department<input value={departmentForm.hod} onChange={e=>setDepartmentForm({...departmentForm,hod:e.target.value})} placeholder="HOD name"/></label><label>Programme / description<input value={departmentForm.description} onChange={e=>setDepartmentForm({...departmentForm,description:e.target.value})} placeholder="Department programmes"/></label><button className="primary" type="submit">Add department</button></form></article></div>}
    {isAcademicPage&&<>
      <article className="surface academic-controls"><div><div className="eyebrow">ACADEMIC CALENDAR</div><h3>Academic session setup</h3><p>Choose the session and semester to view its subject structure.</p></div><label>Academic year<select value={academicYear} onChange={e=>setAcademicYear(e.target.value)}>{['2025–26','2026–27','2027–28'].map(y=><option key={y}>{y}</option>)}</select></label><label>Semester<select value={semester} onChange={e=>setSemester(e.target.value)}>{Array.from({length:6},(_,i)=>'Semester '+(i+1)).map(s=><option key={s}>{s}</option>)}</select></label></article>
      <div className="module-stats"><article className="kpi"><span>Programmes</span><strong>02</strong><small>B.Sc. IT and B.Sc. CS demo</small></article><article className="kpi"><span>Subjects</span><strong>{subjects.length}</strong><small>Configured subject records</small></article><article className="kpi"><span>Departments</span><strong>{departments.length}</strong><small>Academic units</small></article></div>
      <div className="module-columns"><article className="surface"><div className="panel-heading"><div><h3>Subject catalogue</h3><p>{academicYear} · {semester}</p></div><BookOpen size={18}/></div><div className="table-wrap"><table><thead><tr><th>CODE / SUBJECT</th><th>PROGRAMME</th><th>CREDITS</th><th>TYPE</th></tr></thead><tbody>{subjects.filter(s=>s.semester===semester).map(s=><tr key={s.code}><td><b>{s.name}</b><small className="cell-subtitle">{s.code}</small></td><td>{s.program}</td><td>{s.credits}</td><td>{s.type}</td></tr>)}{!subjects.some(s=>s.semester===semester)&&<tr><td colSpan={4} className="empty-state">No subjects configured for this semester yet.</td></tr>}</tbody></table></div></article><article className="surface"><div className="panel-heading"><div><h3>Add subject</h3><p>Configure a subject and its credit type.</p></div></div><form className="module-form one-column" onSubmit={saveSubject}><label>Subject code<input required value={subjectForm.code} onChange={e=>setSubjectForm({...subjectForm,code:e.target.value.toUpperCase()})} placeholder="IT-501"/></label><label>Subject name<input required value={subjectForm.name} onChange={e=>setSubjectForm({...subjectForm,name:e.target.value})} placeholder="Subject title"/></label><label>Programme<select value={subjectForm.program} onChange={e=>setSubjectForm({...subjectForm,program:e.target.value})}>{['B.Sc. IT','B.Sc. CS','B.Com','BMS'].map(x=><option key={x}>{x}</option>)}</select></label><label>Semester<select value={subjectForm.semester} onChange={e=>setSubjectForm({...subjectForm,semester:e.target.value})}>{Array.from({length:6},(_,i)=>'Semester '+(i+1)).map(x=><option key={x}>{x}</option>)}</select></label><label>Credits<input type="number" min="0" step="0.5" value={subjectForm.credits} onChange={e=>setSubjectForm({...subjectForm,credits:e.target.value})}/></label><label>Subject type<select value={subjectForm.type} onChange={e=>setSubjectForm({...subjectForm,type:e.target.value as SubjectRecord['type']})}>{['Theory','Practical','Tutorial'].map(x=><option key={x}>{x}</option>)}</select></label><button className="primary" type="submit">Save subject</button></form></article></div>
    </>}
  </section>;
}


type WorkRecord={id:string;faculty:string;department:string;assigned:number;completed:number;approvedExtra:number};
type TimetableRecord={id:string;day:string;start:string;end:string;faculty:string;subject:string;className:string;room:string;status:'Scheduled'|'Completed'|'Cancelled';substitute?:string};
const initialWork:WorkRecord[]=[
{id:'WL-014',faculty:'Dr. Meera Shah',department:'Information Technology',assigned:16,completed:14,approvedExtra:0},
{id:'WL-018',faculty:'Prof. Karan Joshi',department:'Information Technology',assigned:16,completed:16,approvedExtra:0},
{id:'WL-026',faculty:'Ms. Priya Nair',department:'Information Technology',assigned:16,completed:12,approvedExtra:0},
{id:'WL-033',faculty:'Mr. Sameer Khan',department:'Computer Science',assigned:16,completed:10,approvedExtra:0}];
const initialTimetable:TimetableRecord[]=[
{id:'TT-01',day:'Monday',start:'09:00',end:'10:00',faculty:'Dr. Meera Shah',subject:'Database Management Systems',className:'SYBSc IT',room:'Room 204',status:'Completed'},
{id:'TT-02',day:'Monday',start:'10:00',end:'11:00',faculty:'Prof. Karan Joshi',subject:'Web Technologies',className:'FYBSc IT',room:'Lab 2',status:'Scheduled'},
{id:'TT-03',day:'Tuesday',start:'11:00',end:'12:00',faculty:'Ms. Priya Nair',subject:'Programming Fundamentals',className:'FYBSc IT',room:'Room 106',status:'Scheduled'},
{id:'TT-04',day:'Wednesday',start:'10:00',end:'11:00',faculty:'Mr. Sameer Khan',subject:'Software Engineering',className:'TYBSc CS',room:'Room 204',status:'Scheduled'},
{id:'TT-05',day:'Thursday',start:'12:00',end:'13:00',faculty:'Dr. Meera Shah',subject:'Cloud Computing',className:'TYBSc IT',room:'Lab 1',status:'Scheduled'}];
function WorkloadTimetableModule({page,role}:{page:string;role:Role}) {
 const [work,setWork]=useState<WorkRecord[]>(()=>readDemo('sia-workload-records',initialWork));
 const [extraApprovalHours,setExtraApprovalHours]=useState<Record<string,string>>({});
 const [slots,setSlots]=useState<TimetableRecord[]>(()=>readDemo('sia-timetable-records',initialTimetable));
 const [faculty]=useState<FacultyRecord[]>(()=>readDemo('sia-faculty-records',initialFaculty));
 const [departments]=useState<DepartmentRecord[]>(()=>readDemo('sia-departments',initialDepartments));
 const ownDepartment='Information Technology';
 const [workForm,setWorkForm]=useState({faculty:'Dr. Meera Shah',department:'Information Technology',assigned:'16',completed:'0'});
 const [slotForm,setSlotForm]=useState({day:'Monday',start:'09:00',end:'10:00',faculty:'Dr. Meera Shah',subject:'',className:'FYBSc IT',room:'Room 204'});
 const [search,setSearch]=useState('');const [feedback,setFeedback]=useState('');const [clash,setClash]=useState('');
 const [extraTarget,setExtraTarget]=useState<string|null>(null);const [extraHours,setExtraHours]=useState('1');
 const isWorkload=page==='Workload Management'||page==='Workload Allocation'||page==='My Workload';
 const isMy=page==='My Workload';const isMyTimetable=page==='My Timetable';
 const title=isWorkload?(isMy?'My Workload':'Workload Management'):(isMyTimetable?'My Timetable':'Timetable');
 const saveWork=(items:WorkRecord[])=>{setWork(items);localStorage.setItem('sia-workload-records',JSON.stringify(items));};
 const saveSlots=(items:TimetableRecord[])=>{setSlots(items);localStorage.setItem('sia-timetable-records',JSON.stringify(items));};
 const visibleWork=work.filter(w=>(!isMy||w.faculty==='Dr. Meera Shah')&&(w.faculty+' '+w.department).toLowerCase().includes(search.toLowerCase()));
 const visibleSlots=slots.filter(s=>(!isMyTimetable||s.faculty==='Dr. Meera Shah')&&(s.day+' '+s.faculty+' '+s.subject+' '+s.className).toLowerCase().includes(search.toLowerCase()));
 const updateWork=(id:string,field:'assigned'|'completed',value:number)=>saveWork(work.map(w=>w.id===id?{...w,[field]:Math.max(0,value)}:w));
 const approveExtra=(id:string)=>{const record=work.find(w=>w.id===id);const hours=Math.max(0,Number(extraHours)||0);if(!record||hours<=0||hours>Math.max(0,record.completed-16-record.approvedExtra)){setFeedback('Approval exceeds the completed hours above the 16-hour standard.');return;}saveWork(work.map(w=>w.id===id?{...w,approvedExtra:w.approvedExtra+hours}:w));setExtraTarget(null);setFeedback('Eligible completed extra hours approved and recorded.');};
 const addWork=(e:FormEvent<HTMLFormElement>)=>{e.preventDefault();if(!workForm.faculty)return;const assigned=Math.max(0,Number(workForm.assigned)||0);const completed=Math.max(0,Number(workForm.completed)||0);if(completed>assigned){setFeedback('Completed hours cannot exceed assigned hours in this allocation. Record additional teaching through an approved extra-hours process.');return;}const existing=work.find(w=>w.faculty===workForm.faculty);const record:WorkRecord={id:existing?.id||'WL-'+Date.now(),faculty:workForm.faculty,department:workForm.department,assigned,completed,approvedExtra:existing?.approvedExtra||0};saveWork([record,...work.filter(w=>w.faculty!==record.faculty)]);setFeedback(assigned>16?'Allocation saved. Assigned hours exceed the 16-hour standard; review the allocation.':'Workload allocation saved in this browser.');};
 const overlaps=(a:string,b:string,c:string,d:string)=>a<d&&c<b;
 const addSlot=(e:FormEvent<HTMLFormElement>)=>{e.preventDefault();setClash('');if(slotForm.end<=slotForm.start){setClash('End time must be later than start time.');return;}
 const conflict=slots.find(s=>s.day===slotForm.day&&s.status!=='Cancelled'&&overlaps(slotForm.start,slotForm.end,s.start,s.end)&&(s.faculty===slotForm.faculty||s.room.trim().toLowerCase()===slotForm.room.trim().toLowerCase()));
 if(conflict){setClash(conflict.faculty===slotForm.faculty?'Faculty clash: '+slotForm.faculty+' already has '+conflict.subject+' ('+conflict.start+'–'+conflict.end+').':'Room clash: '+slotForm.room+' is already booked for '+conflict.subject+' ('+conflict.start+'–'+conflict.end+').');return;}
 saveSlots([{id:'TT-'+Date.now(),...slotForm,status:'Scheduled'},...slots]);setFeedback('Timetable slot added. No faculty or room clash detected.');setSlotForm({...slotForm,subject:''});};
 const markCompleted=(id:string)=>{const slot=slots.find(s=>s.id===id);if(!slot||slot.status!=='Scheduled')return;saveSlots(slots.map(s=>s.id===id?{...s,status:'Completed'}:s));const record=work.find(w=>w.faculty===slot.faculty);if(record)saveWork(work.map(w=>w.id===record.id?{...w,completed:w.completed+1}:w));setFeedback('Session marked completed. One teaching hour credited to the assigned faculty.');};
 const assignSubstitute=(id:string,name:string)=>{const original=slots.find(s=>s.id===id);if(!original||!name)return;saveSlots(slots.map(s=>s.id===id?{...s,substitute:name,status:'Completed'}:s));const target=work.find(w=>w.faculty===name);if(target)saveWork(work.map(w=>w.id===target.id?{...w,completed:w.completed+1}:w));setFeedback('Substitute '+name+' credited for this completed session. Original faculty receives no completed-hour credit.');};
 const days=['Monday','Tuesday','Wednesday','Thursday','Friday','Saturday'];
 const totalAssigned=visibleWork.reduce((n,w)=>n+w.assigned,0);const totalCompleted=visibleWork.reduce((n,w)=>n+w.completed,0);
 return <section className="module-page">
 <div className="page-heading"><div><div className="eyebrow">ACADEMIC OPERATIONS · {role.toUpperCase()}</div><h1>{title}</h1><p>{isWorkload?'Allocate and track weekly teaching hours, completed sessions and approved extra hours.':'Build the weekly teaching schedule and identify faculty or classroom clashes before saving.'}</p></div></div>
 <div className="notice"><span className="notice-dot"/><div><b>Local demo records</b><small>Workload and timetable changes are stored in this browser only. All sessions below are sample data.</small></div></div>
 {feedback&&<div className="module-feedback" role="status">{feedback}</div>}
 {isWorkload?<><div className="module-stats"><article className="kpi"><span>Total assigned hours</span><strong>{totalAssigned}</strong><small>Planned teaching allocation · weekly</small></article><article className="kpi"><span>Total completed hours</span><strong>{totalCompleted}</strong><small>Actual completed teaching · weekly</small></article><article className="kpi"><span>Standard benchmark</span><strong>16 hrs</strong><small>Per faculty member · assigned and completed tracked separately</small></article></div>
 <div className="module-columns">{!isMy&&<article className="surface"><div className="panel-heading"><div><h3>Allocate teaching workload</h3><p>Set the weekly assigned and completed hours.</p></div><BookOpen size={18}/></div><form className="module-form one-column" onSubmit={addWork}>
 <label>Faculty member<select value={workForm.faculty} onChange={e=>{const f=faculty.find(x=>x.name===e.target.value);setWorkForm({...workForm,faculty:e.target.value,department:f?.department||workForm.department})}}>{faculty.filter(f=>role!=='HOD'||f.department===ownDepartment).map(f=><option key={f.id}>{f.name}</option>)}</select></label>
 <label>Department<select value={workForm.department} onChange={e=>setWorkForm({...workForm,department:e.target.value})}>{departments.map(d=><option key={d.id}>{d.name}</option>)}</select></label>
 <label>Assigned hours / week<input type="number" min="0" max="60" value={workForm.assigned} onChange={e=>setWorkForm({...workForm,assigned:e.target.value})}/></label>
 <label>Completed hours<input type="number" min="0" max="60" value={workForm.completed} onChange={e=>setWorkForm({...workForm,completed:e.target.value})}/></label><button className="primary" type="submit">Save allocation</button></form></article>}
 <article className="surface"><div className="panel-heading"><div><h3>Workload rules</h3><p>Current calculation policy</p></div><ShieldCheck size={18}/></div><div className="rule-list"><div><b>16 hours</b><span>Standard teaching workload benchmark per faculty member per week. Assigned and completed hours are reported separately.</span></div><div><b>Above 16 hours</b><span>Only approved completed extra hours are eligible for payment.</span></div><div><b>Substitute teaching</b><span>Credit goes to the substitute who completed the lecture; the original teacher receives no credit for that session.</span></div></div></article></div>
 <article className="surface"><div className="module-toolbar"><div><h3>{isMy?'Your teaching allocation':'Faculty workload register'}</h3><p>Assigned hours and completed hours are tracked separately against the 16-hour standard.</p></div><label className="module-search"><Search size={15}/><input value={search} onChange={e=>setSearch(e.target.value)} placeholder="Search faculty or department"/></label></div>
 <div className="table-wrap"><table><thead><tr><th>FACULTY</th><th>DEPARTMENT</th><th>ASSIGNED</th><th>ASSIGNMENT VS 16H</th><th>COMPLETED</th><th>COMPLETION VS 16H</th><th>APPROVED EXTRA</th><th>ACTION</th></tr></thead><tbody>{visibleWork.map(w=><tr key={w.id}><td><b>{w.faculty}</b><small className="cell-subtitle">{w.id}</small></td><td>{w.department}</td><td><input className="table-number" type="number" min="0" max="60" value={w.assigned} onChange={e=>updateWork(w.id,'assigned',Number(e.target.value))} disabled={isMy}/></td><td><span className={'status '+(w.assigned>16?'amber':'green')}>{w.assigned>16?(w.assigned-16)+' hrs over':w.assigned===16?'On target':(16-w.assigned)+' hrs under'}</span></td><td><input className="table-number" type="number" min="0" max="80" value={w.completed} onChange={e=>updateWork(w.id,'completed',Number(e.target.value))} disabled={isMy}/></td><td><span className={'status '+(w.completed>=16?'green':'blue')}>{w.completed>16?(w.completed-16)+' hrs extra':w.completed===16?'Target met':(16-w.completed)+' hrs remaining'}</span></td><td>{w.approvedExtra} hrs</td><td>{!isMy&&<button className="secondary small" disabled={w.completed<=16+w.approvedExtra} onClick={()=>{setExtraTarget(w.id);setExtraHours(String(Math.max(0,w.completed-16-w.approvedExtra)))}}>Approve extra</button>}</td></tr>)}</tbody></table></div>
 {extraTarget&&<div className="inline-approval"><label>Extra hours to approve<input type="number" min="0.5" step="0.5" value={extraHours} onChange={e=>setExtraHours(e.target.value)}/></label><button className="primary" onClick={()=>approveExtra(extraTarget)}>Confirm approval</button><button className="secondary" onClick={()=>setExtraTarget(null)}>Cancel</button></div>}</article>
 </>:<>
 <div className="module-toolbar"><div><h3>{isMyTimetable?'Your weekly classes':'Weekly timetable'}</h3><p>Monday to Saturday · Clash checks run before a new slot is saved.</p></div><label className="module-search"><Search size={15}/><input value={search} onChange={e=>setSearch(e.target.value)} placeholder="Search day, subject or faculty"/></label></div>
 {!isMyTimetable&&<article className="surface"><div className="panel-heading"><div><h3>Add timetable slot</h3><p>Choose a faculty member, class, time and room.</p></div><CalendarDays size={18}/></div><form className="module-form timetable-form" onSubmit={addSlot}>
 <label>Day<select value={slotForm.day} onChange={e=>setSlotForm({...slotForm,day:e.target.value})}>{days.map(d=><option key={d}>{d}</option>)}</select></label>
 <label>Faculty<select value={slotForm.faculty} onChange={e=>setSlotForm({...slotForm,faculty:e.target.value})}>{faculty.filter(f=>role!=='HOD'||f.department===ownDepartment).map(f=><option key={f.id}>{f.name}</option>)}</select></label>
 <label>Start time<input type="time" required value={slotForm.start} onChange={e=>setSlotForm({...slotForm,start:e.target.value})}/></label><label>End time<input type="time" required value={slotForm.end} onChange={e=>setSlotForm({...slotForm,end:e.target.value})}/></label>
 <label>Subject<input required value={slotForm.subject} onChange={e=>setSlotForm({...slotForm,subject:e.target.value})} placeholder="Subject / paper"/></label><label>Class / division<input required value={slotForm.className} onChange={e=>setSlotForm({...slotForm,className:e.target.value})} placeholder="e.g. SYBSc IT A"/></label><label>Room / lab<input required value={slotForm.room} onChange={e=>setSlotForm({...slotForm,room:e.target.value})} placeholder="Room 204"/></label><div className="form-actions"><button className="primary" type="submit">Check clashes & add slot</button></div></form>
 {clash&&<div className="clash-alert" role="alert"><b>Timetable clash detected</b><span>{clash}</span></div>}</article>}
 <article className="surface"><div className="panel-heading"><div><h3>Weekly schedule</h3><p>{visibleSlots.length} timetable entries</p></div><CalendarDays size={18}/></div><div className="table-wrap"><table><thead><tr><th>DAY / TIME</th><th>SUBJECT / CLASS</th><th>FACULTY</th><th>ROOM</th><th>STATUS</th><th>ACTION</th></tr></thead><tbody>{visibleSlots.slice().sort((a,b)=>days.indexOf(a.day)-days.indexOf(b.day)||a.start.localeCompare(b.start)).map(s=><tr key={s.id}><td><b>{s.day}</b><small className="cell-subtitle">{s.start}–{s.end}</small></td><td><b>{s.subject}</b><small className="cell-subtitle">{s.className}</small></td><td>{s.substitute?<><span className="status amber">Substitute</span><small className="cell-subtitle">{s.substitute}</small></>:s.faculty}</td><td>{s.room}</td><td><span className={'status '+(s.status==='Completed'?'green':s.status==='Cancelled'?'amber':'blue')}>{s.status}</span></td><td>{!isMyTimetable&&s.status==='Scheduled'&&<div className="table-actions"><button className="secondary small" onClick={()=>markCompleted(s.id)}>Complete</button><select aria-label={'Assign substitute for '+s.subject} defaultValue="" onChange={e=>{if(e.target.value)assignSubstitute(s.id,e.target.value)}}><option value="">Substitute…</option>{faculty.filter(f=>f.name!==s.faculty).map(f=><option key={f.id}>{f.name}</option>)}</select></div>}</td></tr>)}</tbody></table></div></article>
 </>}
 </section>;
}


type LeaveRecord={id:string;faculty:string;department:string;type:'Casual'|'Medical'|'Earned'|'Other';from:string;to:string;days:number;reason:string;status:'Pending'|'Approved'|'Rejected';submitted:string;reviewedBy?:string};
type AttendanceRecord={id:string;date:string;faculty:string;department:string;status:'Present'|'Absent'|'On Leave'|'Late';note:string};
const initialLeaves:LeaveRecord[]=[
 {id:'LV-1001',faculty:'Ms. Priya Nair',department:'Information Technology',type:'Casual',from:'2026-12-14',to:'2026-12-15',days:2,reason:'Personal commitment',status:'Pending',submitted:'2026-12-10'},
 {id:'LV-1002',faculty:'Mr. Sameer Khan',department:'Computer Science',type:'Medical',from:'2026-12-08',to:'2026-12-08',days:1,reason:'Medical appointment',status:'Approved',submitted:'2026-12-07',reviewedBy:'HOD'}
];
const initialAttendance:AttendanceRecord[]=[
 {id:'AT-01',date:'2026-12-10',faculty:'Dr. Meera Shah',department:'Information Technology',status:'Present',note:''},
 {id:'AT-02',date:'2026-12-10',faculty:'Prof. Karan Joshi',department:'Information Technology',status:'Present',note:''},
 {id:'AT-03',date:'2026-12-10',faculty:'Ms. Priya Nair',department:'Information Technology',status:'On Leave',note:'Approved leave'},
 {id:'AT-04',date:'2026-12-10',faculty:'Mr. Sameer Khan',department:'Computer Science',status:'Late',note:'Reported after first period'},
 {id:'AT-05',date:'2026-12-10',faculty:'Dr. Neha Kulkarni',department:'Commerce',status:'Present',note:''}
];
function LeaveAttendanceModule({page,role}:{page:string;role:Role}) {
 const [faculty]=useState<FacultyRecord[]>(()=>readDemo('sia-faculty-records',initialFaculty));
 const [leaves,setLeaves]=useState<LeaveRecord[]>(()=>readDemo('sia-leave-records',initialLeaves));
 const [attendance,setAttendance]=useState<AttendanceRecord[]>(()=>readDemo('sia-attendance-records',initialAttendance));
 const [slots,setSlots]=useState<TimetableRecord[]>(()=>readDemo('sia-timetable-records',initialTimetable));
 const [work,setWork]=useState<WorkRecord[]>(()=>readDemo('sia-workload-records',initialWork));
 const [extraApprovalHours,setExtraApprovalHours]=useState<Record<string,string>>({});
 const [form,setForm]=useState({faculty:'Dr. Meera Shah',type:'Casual' as LeaveRecord['type'],from:'2026-12-14',to:'2026-12-14',reason:''});
 const [attForm,setAttForm]=useState({date:'2026-12-10',faculty:'Dr. Meera Shah',status:'Present' as AttendanceRecord['status'],note:''});
 const [filter,setFilter]=useState('All');const [search,setSearch]=useState('');const [message,setMessage]=useState('');
 const [substitutes,setSubstitutes]=useState<Record<string,string>>({});
 const isFaculty=role==='Faculty';const isHod=role==='HOD';const canReview=role==='Administrator'||role==='Principal'||isHod;const canMark=!isFaculty;
 const ownName='Dr. Meera Shah';const ownDepartment='Information Technology';
 const persistLeaves=(v:LeaveRecord[])=>{setLeaves(v);localStorage.setItem('sia-leave-records',JSON.stringify(v));};
 const persistAttendance=(v:AttendanceRecord[])=>{setAttendance(v);localStorage.setItem('sia-attendance-records',JSON.stringify(v));};
 const visibleLeaves=leaves.filter(x=>(!isFaculty||x.faculty===ownName)&&(!isHod||x.department===ownDepartment)&&(filter==='All'||x.status===filter)&&(x.faculty+' '+x.department+' '+x.type).toLowerCase().includes(search.toLowerCase()));
 const visibleAttendance=attendance.filter(x=>(!isFaculty||x.faculty===ownName)&&(!isHod||x.department===ownDepartment)&&(x.faculty+' '+x.department+' '+x.date).toLowerCase().includes(search.toLowerCase()));
 const submitLeave=(e:FormEvent<HTMLFormElement>)=>{e.preventDefault();const person=faculty.find(f=>f.name===form.faculty);if(!person||form.to<form.from){setMessage('Please check the faculty member and leave dates.');return;}const days=Math.max(1,Math.round((new Date(form.to+'T00:00:00').getTime()-new Date(form.from+'T00:00:00').getTime())/86400000)+1);persistLeaves([{id:'LV-'+Date.now(),faculty:person.name,department:person.department,type:form.type,from:form.from,to:form.to,days,reason:form.reason,status:'Pending',submitted:new Date().toISOString().slice(0,10)},...leaves]);setForm({...form,reason:''});setMessage('Leave request submitted and saved in this browser.');};
 const reviewLeave=(id:string,status:'Approved'|'Rejected')=>{if(!canReview)return;const target=leaves.find(x=>x.id===id);if(!target||target.status!=='Pending'||(isHod&&target.department!==ownDepartment))return;persistLeaves(leaves.map(x=>x.id===id?{...x,status,reviewedBy:role}:x));setMessage('Leave request '+status.toLowerCase()+'.');};
 const approveExtraHours=(id:string)=>{if(!canReview)return;const record=work.find(x=>x.id===id);const hours=Math.max(0,Number(extraApprovalHours[id])||0);if(!record||hours<=0||hours>Math.max(0,record.completed-16-record.approvedExtra)||(isHod&&record.department!==ownDepartment)){setMessage('Enter eligible completed extra hours above the 16-hour weekly standard.');return;}const next=work.map(x=>x.id===id?{...x,approvedExtra:x.approvedExtra+hours}:x);setWork(next);localStorage.setItem('sia-workload-records',JSON.stringify(next));setMessage(hours+' extra hour(s) approved for '+record.faculty+'.');};
 const markAttendance=(e:FormEvent<HTMLFormElement>)=>{e.preventDefault();const person=faculty.find(f=>f.name===attForm.faculty);if(!person)return;const existing=attendance.find(x=>x.date===attForm.date&&x.faculty===attForm.faculty);const row:AttendanceRecord={id:existing?.id||'AT-'+Date.now(),...attForm,department:person.department};persistAttendance(existing?attendance.map(x=>x.id===existing.id?row:x):[row,...attendance]);setMessage('Attendance record saved.');};
 const assignCover=(row:AttendanceRecord)=>{const name=substitutes[row.id];if(!name||!['Absent','On Leave'].includes(row.status))return;const dayName=new Date(row.date+'T00:00:00').toLocaleDateString('en-US',{weekday:'long'});const affected=slots.filter(s=>s.faculty===row.faculty&&s.day===dayName&&s.status==='Scheduled');if(!affected.length){setMessage('No scheduled sessions were found for '+row.faculty+' on '+dayName+'.');return;}const affectedIds=new Set(affected.map(s=>s.id));const next=slots.map(s=>affectedIds.has(s.id)?{...s,substitute:name,status:'Completed' as const}:s);setSlots(next);localStorage.setItem('sia-timetable-records',JSON.stringify(next));const updated=work.map(w=>w.faculty===name?{...w,completed:w.completed+affected.length}:w);setWork(updated);localStorage.setItem('sia-workload-records',JSON.stringify(updated));setMessage(name+' assigned to '+affected.length+' session(s) on '+dayName+'. Completed-hour credit goes to the substitute only.');};
 const title=page==='Leave Requests'?'Leave Requests':page==='Leave Administration'?'Leave Administration':page==='Approvals'?'Approvals':'Leave & Attendance';
 return <section className="module-page">
  <div className="page-heading"><div><div className="eyebrow">PEOPLE OPERATIONS · {role.toUpperCase()}</div><h1>{title}</h1><p>Manage faculty leave, daily attendance, absence coverage and approval decisions.</p></div></div>
  <div className="notice"><span className="notice-dot"/><div><b>Local demo records</b><small>Leave, attendance and substitute updates are stored in this browser only. Sample records are illustrative.</small></div></div>
  {message&&<div className="module-feedback" role="status">{message}</div>}
  <div className="module-stats"><article className="kpi"><span>Leave requests</span><strong>{leaves.filter(x=>!isHod||x.department===ownDepartment).length}</strong><small>Visible requests</small></article><article className="kpi"><span>Pending review</span><strong>{leaves.filter(x=>x.status==='Pending'&&(!isHod||x.department===ownDepartment)).length}</strong><small>Awaiting decision</small></article><article className="kpi"><span>Attendance entries</span><strong>{visibleAttendance.length}</strong><small>Saved daily records</small></article></div>
  {isFaculty&&<article className="surface module-form-card"><div className="panel-heading"><div><h3>Apply for leave</h3><p>Submit a request for review by the authorised college office.</p></div><CalendarDays size={18}/></div><form className="module-form" onSubmit={submitLeave}>
   <label>Faculty member<select value={form.faculty} onChange={e=>setForm({...form,faculty:e.target.value})}><option>{ownName}</option></select></label>
   <label>Leave type<select value={form.type} onChange={e=>setForm({...form,type:e.target.value as LeaveRecord['type']})}>{['Casual','Medical','Earned','Other'].map(x=><option key={x}>{x}</option>)}</select></label>
   <label>From date<input type="date" required value={form.from} onChange={e=>setForm({...form,from:e.target.value})}/></label><label>To date<input type="date" min={form.from} required value={form.to} onChange={e=>setForm({...form,to:e.target.value})}/></label>
   <label className="span-two">Reason<textarea required value={form.reason} onChange={e=>setForm({...form,reason:e.target.value})} placeholder="Briefly explain the reason for leave"/></label><div className="form-actions"><button className="primary" type="submit">Submit leave request</button></div>
  </form></article>}
  <article className="surface"><div className="module-toolbar"><div><h3>Leave register</h3><p>{visibleLeaves.length} matching requests · Pending requests require an authorised review.</p></div><div className="toolbar-filters"><select value={filter} onChange={e=>setFilter(e.target.value)} aria-label="Filter leave status">{['All','Pending','Approved','Rejected'].map(x=><option key={x}>{x}</option>)}</select><label className="module-search"><Search size={15}/><input value={search} onChange={e=>setSearch(e.target.value)} placeholder="Search faculty or department"/></label></div></div>
   <div className="table-wrap"><table><thead><tr><th>FACULTY / DEPARTMENT</th><th>LEAVE</th><th>DATES</th><th>DAYS</th><th>REASON</th><th>STATUS</th><th>DECISION</th></tr></thead><tbody>{visibleLeaves.map(x=><tr key={x.id}><td><b>{x.faculty}</b><small className="cell-subtitle">{x.department} · {x.id}</small></td><td>{x.type}</td><td>{x.from}<small className="cell-subtitle">to {x.to}</small></td><td>{x.days}</td><td>{x.reason}</td><td><span className={'status '+(x.status==='Approved'?'green':x.status==='Rejected'?'amber':'blue')}>{x.status}</span>{x.reviewedBy&&<small className="cell-subtitle">By {x.reviewedBy}</small>}</td><td>{canReview&&x.status==='Pending'&&(!isHod||x.department===ownDepartment)?<div className="table-actions"><button className="secondary small" onClick={()=>reviewLeave(x.id,'Approved')}>Approve</button><button className="secondary small" onClick={()=>reviewLeave(x.id,'Rejected')}>Reject</button></div>:<span className="cell-subtitle">{x.status==='Pending'?'Awaiting authorised review':'No action'}</span>}</td></tr>)}{!visibleLeaves.length&&<tr><td colSpan={7} className="empty-state">No leave requests match this view.</td></tr>}</tbody></table></div>
  </article>
  {page==='Approvals'&&<article className="surface"><div className="panel-heading"><div><h3>Extra-hours approval</h3><p>Approve only completed teaching hours above the 16-hour weekly standard.</p></div><Clock3 size={18}/></div><div className="table-wrap"><table><thead><tr><th>FACULTY</th><th>DEPARTMENT</th><th>COMPLETED</th><th>ALREADY APPROVED</th><th>ELIGIBLE</th><th>HOURS TO APPROVE</th><th>ACTION</th></tr></thead><tbody>{work.filter(w=>(!isHod||w.department===ownDepartment)&&w.completed>16+w.approvedExtra).map(w=><tr key={w.id}><td><b>{w.faculty}</b></td><td>{w.department}</td><td>{w.completed} hrs</td><td>{w.approvedExtra} hrs</td><td>{w.completed-16-w.approvedExtra} hrs</td><td><input aria-label={'Extra hours for '+w.faculty} type="number" min="0.5" max={w.completed-16-w.approvedExtra} step="0.5" value={extraApprovalHours[w.id]??String(w.completed-16-w.approvedExtra)} onChange={e=>setExtraApprovalHours({...extraApprovalHours,[w.id]:e.target.value})}/></td><td><button className="primary small" onClick={()=>approveExtraHours(w.id)}>Approve</button></td></tr>)}{!work.some(w=>(!isHod||w.department===ownDepartment)&&w.completed>16+w.approvedExtra)&&<tr><td colSpan={7} className="empty-state">No eligible completed extra hours are awaiting approval.</td></tr>}</tbody></table></div></article>}
  {canMark&&<article className="surface module-form-card"><div className="panel-heading"><div><h3>Record faculty attendance</h3><p>Mark daily attendance for a faculty member.</p></div><UserCheck size={18}/></div><form className="module-form attendance-form" onSubmit={markAttendance}>
   <label>Date<input type="date" required value={attForm.date} onChange={e=>setAttForm({...attForm,date:e.target.value})}/></label>
   <label>Faculty member<select value={attForm.faculty} onChange={e=>setAttForm({...attForm,faculty:e.target.value})}>{faculty.filter(f=>!isHod||f.department===ownDepartment).map(f=><option key={f.id}>{f.name}</option>)}</select></label>
   <label>Attendance status<select value={attForm.status} onChange={e=>setAttForm({...attForm,status:e.target.value as AttendanceRecord['status']})}>{['Present','Absent','On Leave','Late'].map(x=><option key={x}>{x}</option>)}</select></label>
   <label>Note<input value={attForm.note} onChange={e=>setAttForm({...attForm,note:e.target.value})} placeholder="Optional note"/></label><div className="form-actions"><button className="primary" type="submit">Save attendance</button></div>
  </form></article>}
  <article className="surface"><div className="module-toolbar"><div><h3>Faculty attendance register</h3><p>Daily status and absence coverage.</p></div></div><div className="table-wrap"><table><thead><tr><th>DATE</th><th>FACULTY</th><th>DEPARTMENT</th><th>STATUS</th><th>NOTE</th><th>SUBSTITUTE COVER</th></tr></thead><tbody>{visibleAttendance.map(x=><tr key={x.id}><td>{x.date}</td><td><b>{x.faculty}</b></td><td>{x.department}</td><td><span className={'status '+(x.status==='Present'?'green':x.status==='Absent'?'amber':'blue')}>{x.status}</span></td><td>{x.note||'—'}</td><td>{canMark&&['Absent','On Leave'].includes(x.status)?<div className="table-actions"><select value={substitutes[x.id]||''} onChange={e=>setSubstitutes({...substitutes,[x.id]:e.target.value})}><option value="">Choose substitute</option>{faculty.filter(f=>f.name!==x.faculty&&(!isHod||f.department===ownDepartment)).map(f=><option key={f.id}>{f.name}</option>)}</select><button className="secondary small" disabled={!substitutes[x.id]} onClick={()=>assignCover(x)}>Assign</button></div>:<span className="cell-subtitle">—</span>}</td></tr>)}{!visibleAttendance.length&&<tr><td colSpan={6} className="empty-state">No attendance entries found.</td></tr>}</tbody></table></div></article>
 </section>;
}


type DevelopmentRecord={id:string;faculty:string;department:string;category:'FDP'|'Workshop'|'Conference'|'Training';title:string;organiser:string;startDate:string;endDate:string;hours:number;status:'Draft'|'Submitted'|'Verified'|'Rejected';certificateName:string;certificateData?:string};
type ResearchRecord={id:string;faculty:string;department:string;kind:'Journal'|'Conference paper'|'Book'|'Chapter'|'Patent'|'Project';title:string;venue:string;year:string;doi:string;status:'Submitted'|'Verified'|'Rejected'};
type AccreditationEvidence={id:string;faculty:string;department:string;criterion:string;title:string;description:string;fileName:string;fileData?:string;submitted:string;status:'Pending'|'Verified'|'Rejected';verifiedBy?:string};
const initialDevelopment:DevelopmentRecord[]=[
 {id:'FD-101',faculty:'Dr. Meera Shah',department:'Information Technology',category:'FDP',title:'Outcome Based Education',organiser:'University of Mumbai',startDate:'2026-08-12',endDate:'2026-08-14',hours:18,status:'Verified',certificateName:'OBE-certificate.pdf'},
 {id:'FD-102',faculty:'Prof. Karan Joshi',department:'Information Technology',category:'Workshop',title:'Modern Web Application Development',organiser:'SIA College',startDate:'2026-10-05',endDate:'2026-10-05',hours:6,status:'Submitted',certificateName:'Web-workshop.pdf'}
];
const initialResearch:ResearchRecord[]=[
 {id:'RS-101',faculty:'Dr. Meera Shah',department:'Information Technology',kind:'Journal',title:'Sustainable Computing in Higher Education',venue:'Journal of Applied Computing',year:'2026',doi:'10.1234/demo.2026.01',status:'Submitted'}
];
const initialEvidence:AccreditationEvidence[]=[
 {id:'IQ-201',faculty:'Dr. Meera Shah',department:'Information Technology',criterion:'2.3 Teaching-Learning Process',title:'Faculty FDP participation evidence',description:'Faculty development participation records for the current academic year.',fileName:'FDP-register.pdf',submitted:'2026-12-08',status:'Pending'},
 {id:'IQ-202',faculty:'Prof. Karan Joshi',department:'Information Technology',criterion:'3.2 Innovation and Research',title:'Research publication list',description:'Department publication summary and supporting details.',fileName:'Publication-list.pdf',submitted:'2026-12-09',status:'Verified',verifiedBy:'Principal'}
];
function FacultyDevelopmentModule({page,role}:{page:string;role:Role}) {
 const [faculty]=useState<FacultyRecord[]>(()=>readDemo('sia-faculty-records',initialFaculty));
 const [development,setDevelopment]=useState<DevelopmentRecord[]>(()=>readDemo('sia-development-records',initialDevelopment));
 const [research,setResearch]=useState<ResearchRecord[]>(()=>readDemo('sia-research-records',initialResearch));
 const [evidence,setEvidence]=useState<AccreditationEvidence[]>(()=>readDemo('sia-iqac-evidence',initialEvidence));
 const [message,setMessage]=useState('');
 const [search,setSearch]=useState('');
 const [statusFilter,setStatusFilter]=useState('All');
 const [devForm,setDevForm]=useState({faculty:'Dr. Meera Shah',category:'FDP' as DevelopmentRecord['category'],title:'',organiser:'',startDate:'2026-12-10',endDate:'2026-12-10',hours:'6'});
 const [researchForm,setResearchForm]=useState({faculty:'Dr. Meera Shah',kind:'Journal' as ResearchRecord['kind'],title:'',venue:'',year:'2026',doi:''});
 const [evidenceForm,setEvidenceForm]=useState({faculty:'Dr. Meera Shah',criterion:'2.3 Teaching-Learning Process',title:'',description:''});
 const [certificate,setCertificate]=useState<File|null>(null);
 const [evidenceFile,setEvidenceFile]=useState<File|null>(null);
 const isFaculty=role==='Faculty';
 const canVerify=role==='Administrator'||role==='Principal'||role==='HOD';
 const canSubmitEvidence=role==='Administrator'||role==='Principal'||role==='HOD'||role==='Faculty';
 const ownName='Dr. Meera Shah';
 const ownDepartment='Information Technology';
 const visibleDev=development.filter(x=>(!isFaculty||x.faculty===ownName)&&(role!=='HOD'||x.department===ownDepartment)&&(x.faculty+' '+x.department+' '+x.title+' '+x.category).toLowerCase().includes(search.toLowerCase())&&(statusFilter==='All'||x.status===statusFilter));
 const visibleResearch=research.filter(x=>(!isFaculty||x.faculty===ownName)&&(role!=='HOD'||x.department===ownDepartment)&&(x.faculty+' '+x.department+' '+x.title+' '+x.kind).toLowerCase().includes(search.toLowerCase()));
 const visibleEvidence=evidence.filter(x=>(!isFaculty||x.faculty===ownName)&&(role!=='HOD'||x.department===ownDepartment)&&(x.faculty+' '+x.department+' '+x.title+' '+x.criterion).toLowerCase().includes(search.toLowerCase())&&(statusFilter==='All'||x.status===statusFilter));
 const saveDev=(rows:DevelopmentRecord[])=>{setDevelopment(rows);localStorage.setItem('sia-development-records',JSON.stringify(rows));};
 const saveResearch=(rows:ResearchRecord[])=>{setResearch(rows);localStorage.setItem('sia-research-records',JSON.stringify(rows));};
 const saveEvidence=(rows:AccreditationEvidence[])=>{setEvidence(rows);localStorage.setItem('sia-iqac-evidence',JSON.stringify(rows));};
 const facultyFor=(name:string)=>faculty.find(x=>x.name===name);
 const readFile=(file:File|null,callback:(name:string,data?:string)=>void)=>{if(!file){callback('');return;}if(file.size>2*1024*1024){setMessage('File is larger than 2 MB. Choose a smaller PDF or image.');return;}const reader=new FileReader();reader.onload=()=>callback(file.name,typeof reader.result==='string'?reader.result:undefined);reader.onerror=()=>setMessage('Could not read the selected file.');reader.readAsDataURL(file);};
 const addDevelopment=(e:FormEvent<HTMLFormElement>)=>{e.preventDefault();const person=facultyFor(devForm.faculty);if(!person||(role==='HOD'&&person.department!==ownDepartment)||!devForm.title.trim()||devForm.endDate<devForm.startDate){setMessage('Check the activity title, faculty and dates.');return;}readFile(certificate,(fileName,fileData)=>{const row:DevelopmentRecord={id:'FD-'+Date.now(),faculty:person.name,department:person.department,category:devForm.category,title:devForm.title.trim(),organiser:devForm.organiser,startDate:devForm.startDate,endDate:devForm.endDate,hours:Math.max(0,Number(devForm.hours)||0),status:'Submitted',certificateName:fileName,certificateData:fileData};saveDev([row,...development]);setDevForm({...devForm,title:'',organiser:''});setCertificate(null);setMessage('Faculty development activity submitted and saved locally.');});};
 const addResearch=(e:FormEvent<HTMLFormElement>)=>{e.preventDefault();const person=facultyFor(researchForm.faculty);if(!person||(role==='HOD'&&person.department!==ownDepartment)||!researchForm.title.trim()){setMessage('Enter a research title and faculty member.');return;}const row:ResearchRecord={id:'RS-'+Date.now(),faculty:person.name,department:person.department,kind:researchForm.kind,title:researchForm.title.trim(),venue:researchForm.venue,year:researchForm.year,doi:researchForm.doi,status:'Submitted'};saveResearch([row,...research]);setResearchForm({...researchForm,title:'',venue:'',doi:''});setMessage('Research record submitted.');};
 const addEvidence=(e:FormEvent<HTMLFormElement>)=>{e.preventDefault();const person=facultyFor(evidenceForm.faculty);if(!person||(role==='HOD'&&person.department!==ownDepartment)||!evidenceForm.title.trim()){setMessage('Enter an evidence title and faculty member.');return;}readFile(evidenceFile,(fileName,fileData)=>{const row:AccreditationEvidence={id:'IQ-'+Date.now(),faculty:person.name,department:person.department,criterion:evidenceForm.criterion,title:evidenceForm.title.trim(),description:evidenceForm.description,fileName, fileData,submitted:new Date().toISOString().slice(0,10),status:'Pending'};saveEvidence([row,...evidence]);setEvidenceForm({...evidenceForm,title:'',description:''});setEvidenceFile(null);setMessage('Evidence submitted to the accreditation review queue.');});};
 const verifyEvidence=(id:string,status:'Verified'|'Rejected')=>{if(!canVerify)return;const row=evidence.find(x=>x.id===id);if(!row||row.status!=='Pending'||(role==='HOD'&&row.department!==ownDepartment))return;saveEvidence(evidence.map(x=>x.id===id?{...x,status,verifiedBy:role}:x));setMessage('Evidence '+status.toLowerCase()+'.');};
 const verifyDevelopment=(id:string,status:'Verified'|'Rejected')=>{if(!canVerify)return;const target=development.find(x=>x.id===id);if(!target||target.status!=='Submitted'||(role==='HOD'&&target.department!==ownDepartment))return;saveDev(development.map(x=>x.id===id&&x.status==='Submitted'?{...x,status}:x));setMessage('Development record '+status.toLowerCase()+'.');};
 const downloadFile=(name:string,data?:string)=>{if(!data){setMessage('This sample record contains a filename only; no file bytes were supplied.');return;}const a=document.createElement('a');a.href=data;a.download=name;a.click();};
 const title=page==='Faculty Development Records'?'Faculty Development Records':page==='Accreditation Criteria'?'Accreditation Criteria':page==='Evidence Repository'?'Accreditation Evidence Repository':page==='Quality Reports'?'Quality Reports':page==='My Documents'?'My Professional Portfolio':'Faculty Development';
 const criteria=['1.1 Curriculum Design and Development','2.3 Teaching-Learning Process','3.2 Innovation and Research','3.4 Extension Activities','4.1 Physical Facilities','5.1 Student Support','6.3 Faculty Empowerment'];
 if(page==='Accreditation Criteria') return <section className="module-page"><div className="page-heading"><div><div className="eyebrow">QUALITY ASSURANCE · {role.toUpperCase()}</div><h1>Accreditation Criteria</h1><p>Browse the criteria areas used to organise institutional evidence.</p></div></div><div className="notice"><span className="notice-dot"/><div><b>Illustrative framework</b><small>Confirm the applicable official framework and wording with the college before production use.</small></div></div><div className="content-grid">{criteria.map((item,i)=><article className="surface" key={item}><div className="panel-heading"><div><h3>{item}</h3><p>{['Curriculum planning, design and review.','Teaching-learning process and academic delivery.','Innovation, research and scholarly output.','Extension activities and community engagement.','Physical facilities and learning infrastructure.','Student support and progression.','Faculty empowerment and professional growth.'][i]}</p></div><span className="kpi-icon">{i+1}</span></div><small className="cell-subtitle">{evidence.filter(x=>x.criterion===item).length} linked evidence record(s)</small></article>)}</div></section>;
 if(page==='Quality Reports') return <section className="module-page"><div className="page-heading"><div><div className="eyebrow">QUALITY ASSURANCE · {role.toUpperCase()}</div><h1>Quality Reports</h1><p>Department-level development, research and evidence summary.</p></div></div><div className="module-stats"><article className="kpi"><span>Development activities</span><strong>{development.length}</strong><small>Local records</small></article><article className="kpi"><span>Research records</span><strong>{research.length}</strong><small>Scholarly outputs</small></article><article className="kpi"><span>Verified evidence</span><strong>{evidence.filter(x=>x.status==='Verified').length}</strong><small>Reviewed items</small></article></div><article className="surface"><div className="panel-heading"><div><h3>Department quality summary</h3><p>Counts from local demo records.</p></div><ChartNoAxesCombined size={18}/></div><div className="table-wrap"><table><thead><tr><th>DEPARTMENT</th><th>ACTIVITIES</th><th>RESEARCH</th><th>VERIFIED</th><th>PENDING</th></tr></thead><tbody>{Array.from(new Set(faculty.map(f=>f.department))).filter(d=>role!=='HOD'||d===ownDepartment).map(d=><tr key={d}><td>{d}</td><td>{development.filter(x=>x.department===d).length}</td><td>{research.filter(x=>x.department===d).length}</td><td>{evidence.filter(x=>x.department===d&&x.status==='Verified').length}</td><td>{evidence.filter(x=>x.department===d&&x.status==='Pending').length}</td></tr>)}</tbody></table></div></article></section>;
 if(page==='Evidence Repository') return <section className="module-page"><div className="page-heading"><div><div className="eyebrow">QUALITY ASSURANCE · {role.toUpperCase()}</div><h1>Evidence Repository</h1><p>Submit, search and review accreditation evidence.</p></div></div><div className="module-stats"><article className="kpi"><span>Total evidence</span><strong>{visibleEvidence.length}</strong><small>Repository records</small></article><article className="kpi"><span>Pending</span><strong>{visibleEvidence.filter(x=>x.status==='Pending').length}</strong><small>Awaiting review</small></article><article className="kpi"><span>Verified</span><strong>{visibleEvidence.filter(x=>x.status==='Verified').length}</strong><small>Reviewed records</small></article></div>{canSubmitEvidence&&<article className="surface module-form-card"><div className="panel-heading"><div><h3>Submit evidence</h3><p>Attach a supporting document to a criterion.</p></div><FolderCheck size={18}/></div><form className="module-form" onSubmit={addEvidence}><label>Evidence owner<select value={evidenceForm.faculty} onChange={e=>setEvidenceForm({...evidenceForm,faculty:e.target.value})}>{faculty.filter(f=>(!isFaculty||f.name===ownName)&&(role!=='HOD'||f.department===ownDepartment)).map(f=><option key={f.id}>{f.name}</option>)}</select></label><label>Criterion<select value={evidenceForm.criterion} onChange={e=>setEvidenceForm({...evidenceForm,criterion:e.target.value})}>{criteria.map(x=><option key={x}>{x}</option>)}</select></label><label>Evidence title<input required value={evidenceForm.title} onChange={e=>setEvidenceForm({...evidenceForm,title:e.target.value})}/></label><label>Attachment<input type="file" accept=".pdf,image/*" onChange={e=>setEvidenceFile(e.target.files?.[0]||null)}/></label><label className="span-two">Description<textarea value={evidenceForm.description} onChange={e=>setEvidenceForm({...evidenceForm,description:e.target.value})}/></label><div className="form-actions"><button className="primary" type="submit">Submit evidence</button></div></form></article>}<article className="surface"><div className="module-toolbar"><div><h3>Evidence register</h3><p>Review document status and verification.</p></div><label className="module-search"><Search size={15}/><input value={search} onChange={e=>setSearch(e.target.value)} placeholder="Search evidence"/></label></div><div className="table-wrap"><table><thead><tr><th>EVIDENCE</th><th>CRITERION / OWNER</th><th>DATE</th><th>FILE</th><th>STATUS / ACTION</th></tr></thead><tbody>{visibleEvidence.map(x=><tr key={x.id}><td>{x.title}</td><td>{x.criterion}<small className="cell-subtitle">{x.faculty} · {x.department}</small></td><td>{x.submitted}</td><td>{x.fileName?<button className="secondary small" onClick={()=>downloadFile(x.fileName,x.fileData)}>Open file</button>:'—'}</td><td>{x.status}{canVerify&&x.status==='Pending'&&<div className="table-actions"><button className="secondary small" onClick={()=>verifyEvidence(x.id,'Verified')}>Verify</button><button className="secondary small" onClick={()=>verifyEvidence(x.id,'Rejected')}>Reject</button></div>}</td></tr>)}{!visibleEvidence.length&&<tr><td colSpan={5} className="empty-state">No evidence found.</td></tr>}</tbody></table></div></article></section>;
 if(page==='My Documents') return <section className="module-page"><div className="page-heading"><div><div className="eyebrow">PERSONAL PORTFOLIO · {role.toUpperCase()}</div><h1>My Documents</h1><p>Files attached to your development and accreditation records.</p></div></div><article className="surface"><div className="table-wrap"><table><thead><tr><th>DOCUMENT</th><th>TYPE</th><th>DATE</th><th>STATUS</th><th>ACTION</th></tr></thead><tbody>{[...visibleDev.filter(x=>x.certificateName).map(x=>({id:x.id,name:x.certificateName||'',type:'Development certificate',date:x.startDate,status:x.status,data:x.certificateData})),...visibleEvidence.filter(x=>x.fileName).map(x=>({id:x.id,name:x.fileName||'',type:'Accreditation evidence',date:x.submitted,status:x.status,data:x.fileData}))].map(x=><tr key={x.id}><td>{x.name}</td><td>{x.type}</td><td>{x.date}</td><td>{x.status}</td><td><button className="secondary small" onClick={()=>downloadFile(x.name,x.data)}>Open file</button></td></tr>)}{!visibleDev.some(x=>x.certificateName)&&!visibleEvidence.some(x=>x.fileName)&&<tr><td colSpan={5} className="empty-state">No uploaded documents available.</td></tr>}</tbody></table></div></article></section>;
 if(page==='Faculty Development Records') return <section className="module-page"><div className="page-heading"><div><div className="eyebrow">FACULTY PORTFOLIO · {role.toUpperCase()}</div><h1>Faculty Development Records</h1><p>Review submitted development activities and scholarly outputs.</p></div></div><div className="module-toolbar"><div><h3>Development activity register</h3><p>{visibleDev.length} matching records.</p></div><label className="module-search"><Search size={15}/><input value={search} onChange={e=>setSearch(e.target.value)} placeholder="Search faculty or activity"/></label></div><article className="surface"><div className="table-wrap"><table><thead><tr><th>FACULTY</th><th>ACTIVITY</th><th>DATES</th><th>HOURS</th><th>CERTIFICATE</th><th>STATUS</th></tr></thead><tbody>{visibleDev.map(x=><tr key={x.id}><td>{x.faculty}<small className="cell-subtitle">{x.department}</small></td><td>{x.title}</td><td>{x.startDate} – {x.endDate}</td><td>{x.hours}</td><td>{x.certificateName?<button className="secondary small" onClick={()=>downloadFile(x.certificateName,x.certificateData)}>Open file</button>:'—'}</td><td>{x.status}{canVerify&&x.status==='Submitted'&&<div className="table-actions"><button className="secondary small" onClick={()=>verifyDevelopment(x.id,'Verified')}>Verify</button><button className="secondary small" onClick={()=>verifyDevelopment(x.id,'Rejected')}>Reject</button></div>}</td></tr>)}{!visibleDev.length&&<tr><td colSpan={6} className="empty-state">No records found.</td></tr>}</tbody></table></div></article></section>;
 return <section className="module-page">
  <div className="page-heading"><div><div className="eyebrow">FACULTY DEVELOPMENT & QUALITY ASSURANCE · {role.toUpperCase()}</div><h1>{title}</h1><p>Maintain professional development, research and accreditation evidence with a transparent review trail.</p></div></div>
  <div className="notice"><span className="notice-dot"/><div><b>Local demo records</b><small>Records are saved in this browser. New attachments up to 2 MB are stored locally; sample entries may show filenames without file content. Backend and shared institutional storage will be added later.</small></div></div>
  {message&&<div className="module-feedback" role="status">{message}</div>}
  <div className="module-stats"><article className="kpi"><span>Development activities</span><strong>{development.filter(x=>!isFaculty||x.faculty===ownName).length}</strong><small>FDPs, workshops, conferences and training</small></article><article className="kpi"><span>Research records</span><strong>{visibleResearch.length}</strong><small>Publications and scholarly work</small></article><article className="kpi"><span>Pending accreditation evidence</span><strong>{evidence.filter(x=>x.status==='Pending').length}</strong><small>Awaiting verification</small></article></div>
  <div className="module-columns"><article className="surface module-form-card"><div className="panel-heading"><div><h3>Add development activity</h3><p>Record FDP, workshop, conference or training participation.</p></div><Award size={18}/></div><form className="module-form" onSubmit={addDevelopment}>
   <label>Faculty member<select value={devForm.faculty} onChange={e=>setDevForm({...devForm,faculty:e.target.value})}>{faculty.filter(f=>(!isFaculty||f.name===ownName)&&(role!=='HOD'||f.department===ownDepartment)).map(f=><option key={f.id}>{f.name}</option>)}</select></label>
   <label>Activity type<select value={devForm.category} onChange={e=>setDevForm({...devForm,category:e.target.value as DevelopmentRecord['category']})}>{['FDP','Workshop','Conference','Training'].map(x=><option key={x}>{x}</option>)}</select></label>
   <label>Activity title<input required value={devForm.title} onChange={e=>setDevForm({...devForm,title:e.target.value})} placeholder="Programme / activity name"/></label>
   <label>Organiser<input value={devForm.organiser} onChange={e=>setDevForm({...devForm,organiser:e.target.value})} placeholder="Institution / organiser"/></label>
   <label>Start date<input type="date" required value={devForm.startDate} onChange={e=>setDevForm({...devForm,startDate:e.target.value})}/></label>
   <label>End date<input type="date" min={devForm.startDate} required value={devForm.endDate} onChange={e=>setDevForm({...devForm,endDate:e.target.value})}/></label>
   <label>Duration (hours)<input type="number" min="0" max="500" value={devForm.hours} onChange={e=>setDevForm({...devForm,hours:e.target.value})}/></label>
   <label>Certificate (PDF/image, max 2 MB)<input type="file" accept=".pdf,image/*" onChange={e=>setCertificate(e.target.files?.[0]||null)}/></label>
   <div className="form-actions"><button className="primary" type="submit">Save activity</button></div>
  </form></article>
  <article className="surface module-form-card"><div className="panel-heading"><div><h3>Add research / publication</h3><p>Record journal papers, conference papers, books and projects.</p></div><FileText size={18}/></div><form className="module-form one-column" onSubmit={addResearch}>
   <label>Faculty member<select value={researchForm.faculty} onChange={e=>setResearchForm({...researchForm,faculty:e.target.value})}>{faculty.filter(f=>!isFaculty||f.name===ownName).map(f=><option key={f.id}>{f.name}</option>)}</select></label>
   <label>Record type<select value={researchForm.kind} onChange={e=>setResearchForm({...researchForm,kind:e.target.value as ResearchRecord['kind']})}>{['Journal','Conference paper','Book','Chapter','Patent','Project'].map(x=><option key={x}>{x}</option>)}</select></label>
   <label>Title<input required value={researchForm.title} onChange={e=>setResearchForm({...researchForm,title:e.target.value})} placeholder="Publication / research title"/></label>
   <label>Journal / publisher / venue<input value={researchForm.venue} onChange={e=>setResearchForm({...researchForm,venue:e.target.value})}/></label>
   <label>Year<input type="number" min="2000" max="2100" value={researchForm.year} onChange={e=>setResearchForm({...researchForm,year:e.target.value})}/></label>
   <label>DOI / URL reference<input value={researchForm.doi} onChange={e=>setResearchForm({...researchForm,doi:e.target.value})}/></label>
   <button className="primary" type="submit">Save research record</button>
  </form></article></div>
  {canSubmitEvidence&&<article className="surface module-form-card"><div className="panel-heading"><div><h3>Submit accreditation evidence</h3><p>Upload a supporting document for the relevant quality criterion.</p></div><FolderCheck size={18}/></div><form className="module-form" onSubmit={addEvidence}>
   <label>Faculty / evidence owner<select value={evidenceForm.faculty} onChange={e=>setEvidenceForm({...evidenceForm,faculty:e.target.value})}>{faculty.filter(f=>(!isFaculty||f.name===ownName)&&(role!=='HOD'||f.department===ownDepartment)).map(f=><option key={f.id}>{f.name}</option>)}</select></label>
   <label>Accreditation criterion<select value={evidenceForm.criterion} onChange={e=>setEvidenceForm({...evidenceForm,criterion:e.target.value})}>{criteria.map(x=><option key={x}>{x}</option>)}</select></label>
   <label>Evidence title<input required value={evidenceForm.title} onChange={e=>setEvidenceForm({...evidenceForm,title:e.target.value})}/></label>
   <label>Attachment (PDF/image, max 2 MB)<input type="file" accept=".pdf,image/*" onChange={e=>setEvidenceFile(e.target.files?.[0]||null)}/></label>
   <label className="span-two">Description<textarea value={evidenceForm.description} onChange={e=>setEvidenceForm({...evidenceForm,description:e.target.value})}/></label>
   <div className="form-actions"><button className="primary" type="submit">Submit evidence</button></div>
  </form></article>}
  <article className="surface"><div className="module-toolbar"><div><h3>Faculty development portfolio</h3><p>{visibleDev.length} matching activity records · Submitted records can be reviewed by authorised roles.</p></div><div className="toolbar-filters"><select value={statusFilter} onChange={e=>setStatusFilter(e.target.value)}>{['All','Submitted','Verified','Rejected','Draft'].map(x=><option key={x}>{x}</option>)}</select><label className="module-search"><Search size={15}/><input value={search} onChange={e=>setSearch(e.target.value)} placeholder="Search activity or faculty"/></label></div></div>
   <div className="table-wrap"><table><thead><tr><th>FACULTY / DEPARTMENT</th><th>ACTIVITY</th><th>ORGANISER / DATES</th><th>HOURS</th><th>CERTIFICATE</th><th>STATUS / REVIEW</th></tr></thead><tbody>{visibleDev.map(x=><tr key={x.id}><td><b>{x.faculty}</b><small className="cell-subtitle">{x.department}</small></td><td>{x.title}<small className="cell-subtitle">{x.category}</small></td><td>{x.organiser||'—'}<small className="cell-subtitle">{x.startDate} to {x.endDate}</small></td><td>{x.hours}</td><td>{x.certificateName?<button className="secondary small" onClick={()=>downloadFile(x.certificateName,x.certificateData)}>Open file</button>:'—'}</td><td><span className={'status '+(x.status==='Verified'?'green':x.status==='Rejected'?'amber':'blue')}>{x.status}</span>{canVerify&&x.status==='Submitted'&&<div className="table-actions"><button className="secondary small" onClick={()=>verifyDevelopment(x.id,'Verified')}>Verify</button><button className="secondary small" onClick={()=>verifyDevelopment(x.id,'Rejected')}>Reject</button></div>}</td></tr>)}{!visibleDev.length&&<tr><td colSpan={6} className="empty-state">No development records found.</td></tr>}</tbody></table></div>
  </article>
  <article className="surface"><div className="module-toolbar"><div><h3>Research and publications</h3><p>{visibleResearch.length} matching scholarly records.</p></div></div><div className="table-wrap"><table><thead><tr><th>FACULTY</th><th>TYPE / TITLE</th><th>VENUE</th><th>YEAR</th><th>DOI / REFERENCE</th><th>STATUS</th></tr></thead><tbody>{visibleResearch.map(x=><tr key={x.id}><td><b>{x.faculty}</b><small className="cell-subtitle">{x.department}</small></td><td>{x.title}<small className="cell-subtitle">{x.kind}</small></td><td>{x.venue||'—'}</td><td>{x.year}</td><td>{x.doi||'—'}</td><td><span className={'status '+(x.status==='Verified'?'green':x.status==='Rejected'?'amber':'blue')}>{x.status}</span></td></tr>)}{!visibleResearch.length&&<tr><td colSpan={6} className="empty-state">No research records found.</td></tr>}</tbody></table></div></article>
  <article className="surface"><div className="module-toolbar"><div><h3>Accreditation evidence repository</h3><p>{visibleEvidence.length} matching evidence records · Administrator, Principal and the relevant HOD can verify or reject.</p></div></div><div className="table-wrap"><table><thead><tr><th>EVIDENCE / OWNER</th><th>CRITERION</th><th>SUBMITTED</th><th>ATTACHMENT</th><th>STATUS / VERIFICATION</th></tr></thead><tbody>{visibleEvidence.map(x=><tr key={x.id}><td><b>{x.title}</b><small className="cell-subtitle">{x.faculty} · {x.department}</small></td><td>{x.criterion}<small className="cell-subtitle">{x.description}</small></td><td>{x.submitted}</td><td>{x.fileName?<button className="secondary small" onClick={()=>downloadFile(x.fileName,x.fileData)}>Open file</button>:'—'}</td><td><span className={'status '+(x.status==='Verified'?'green':x.status==='Rejected'?'amber':'blue')}>{x.status}</span>{x.verifiedBy&&<small className="cell-subtitle">By {x.verifiedBy}</small>}{canVerify&&x.status==='Pending'&&<div className="table-actions"><button className="secondary small" onClick={()=>verifyEvidence(x.id,'Verified')}>Verify</button><button className="secondary small" onClick={()=>verifyEvidence(x.id,'Rejected')}>Reject</button></div>}</td></tr>)}{!visibleEvidence.length&&<tr><td colSpan={5} className="empty-state">No Accreditation evidence found.</td></tr>}</tbody></table></div></article>
  <article className="surface"><div className="panel-heading"><div><h3>Department development summary</h3><p>Counts from local portfolio records.</p></div><ChartNoAxesCombined size={18}/></div><div className="table-wrap"><table><thead><tr><th>DEPARTMENT</th><th>ACTIVITIES</th><th>RESEARCH</th><th>VERIFIED EVIDENCE</th><th>PENDING EVIDENCE</th></tr></thead><tbody>{Array.from(new Set(faculty.map(f=>f.department))).map(dept=><tr key={dept}><td><b>{dept}</b></td><td>{development.filter(x=>x.department===dept).length}</td><td>{research.filter(x=>x.department===dept).length}</td><td>{evidence.filter(x=>x.department===dept&&x.status==='Verified').length}</td><td>{evidence.filter(x=>x.department===dept&&x.status==='Pending').length}</td></tr>)}</tbody></table></div></article>
 </section>;
}


function ReportsModule({role}:{role:Role}) {
 const [faculty]=useState<FacultyRecord[]>(()=>readDemo('sia-faculty-records',initialFaculty));
 const [departments]=useState<DepartmentRecord[]>(()=>readDemo('sia-departments',initialDepartments));
 const [work]=useState<WorkRecord[]>(()=>readDemo('sia-workload-records',initialWork));
 const [slots]=useState<TimetableRecord[]>(()=>readDemo('sia-timetable-records',initialTimetable));
 const [leaves]=useState<LeaveRecord[]>(()=>readDemo('sia-leave-records',initialLeaves));
 const [attendance]=useState<AttendanceRecord[]>(()=>readDemo('sia-attendance-records',initialAttendance));
 const [development]=useState<DevelopmentRecord[]>(()=>readDemo('sia-development-records',initialDevelopment));
 const [research]=useState<ResearchRecord[]>(()=>readDemo('sia-research-records',initialResearch));
 const [evidence]=useState<AccreditationEvidence[]>(()=>readDemo('sia-iqac-evidence',initialEvidence));
 const [academicYear,setAcademicYear]=useState('2026–27');
 const [semester,setSemester]=useState('All semesters');
 const [department,setDepartment]=useState(role==='HOD'?'Information Technology':'All departments');
 const [person,setPerson]=useState(role==='Faculty'?'Dr. Meera Shah':'All faculty');
 const [message,setMessage]=useState('');
 const isFaculty=role==='Faculty'; const isHod=role==='HOD';
 const ownName='Dr. Meera Shah'; const ownDepartment='Information Technology';
 const scopeFaculty=faculty.filter(f=>(!isHod||f.department===ownDepartment)&&(!isFaculty||f.name===ownName));
 const visibleDepartment=isFaculty?ownDepartment:department;
 const facultyScope=(name:string,dept:string)=>((!isFaculty||name===ownName)&&(!isHod||dept===ownDepartment)&&(visibleDepartment==='All departments'||dept===visibleDepartment)&&(person==='All faculty'||name===person));
 const visibleFaculty=scopeFaculty.filter(f=>(visibleDepartment==='All departments'||f.department===visibleDepartment)&&(person==='All faculty'||f.name===person));
 const visibleWork=work.filter(x=>facultyScope(x.faculty,x.department));
 const visibleSlots=slots.filter(x=>facultyScope(x.faculty,faculty.find(f=>f.name===x.faculty)?.department||''));
 const visibleLeaves=leaves.filter(x=>facultyScope(x.faculty,x.department));
 const visibleAttendance=attendance.filter(x=>facultyScope(x.faculty,x.department));
 const visibleDevelopment=development.filter(x=>facultyScope(x.faculty,x.department));
 const visibleResearch=research.filter(x=>facultyScope(x.faculty,x.department));
 const visibleEvidence=evidence.filter(x=>facultyScope(x.faculty,x.department));
 const sum=(values:number[])=>values.reduce((a,b)=>a+b,0);
 const pendingLeaves=visibleLeaves.filter(x=>x.status==='Pending').length;
 const presentCount=visibleAttendance.filter(x=>x.status==='Present').length;
 const reportNote='Report context: '+academicYear+' · '+semester+' · '+visibleDepartment+' · '+(isFaculty?ownName:person)+'. Academic year and semester are labels only because current demo records are not consistently tagged with session or semester metadata; department and faculty filters are applied to the data.';
 const csvCell=(value:unknown)=>'"'+String(value??'').replace(/"/g,'""')+'"';
 const exportCsv=(filename:string,headers:string[],rows:(string|number)[][])=>{
  const csv=[headers,...rows].map(row=>row.map(csvCell).join(',')).join('\r\n');
  const url=URL.createObjectURL(new Blob(['\uFEFF'+csv],{type:'text/csv;charset=utf-8;'}));
  const a=document.createElement('a');a.href=url;a.download=filename;a.click();URL.revokeObjectURL(url);
  setMessage(filename+' exported. Open it in Excel or another spreadsheet app.');
 };
 const exportAll=()=>{
  const rows=[
   ['Faculty', ['Faculty ID','Name','Email','Department','Designation','Status'],visibleFaculty.map(x=>[x.id,x.name,x.email,x.department,x.designation,x.status])],
   ['Workload',['ID','Faculty','Department','Assigned hours','Completed hours','Approved extra hours'],visibleWork.map(x=>[x.id,x.faculty,x.department,x.assigned,x.completed,x.approvedExtra])],
   ['Leave',['ID','Faculty','Department','Type','From','To','Days','Reason','Status','Reviewed by'],visibleLeaves.map(x=>[x.id,x.faculty,x.department,x.type,x.from,x.to,x.days,x.reason,x.status,x.reviewedBy||''])],
   ['Attendance',['ID','Date','Faculty','Department','Status','Note'],visibleAttendance.map(x=>[x.id,x.date,x.faculty,x.department,x.status,x.note])],
   ['Development',['ID','Faculty','Department','Category','Title','Organiser','Start date','End date','Hours','Status'],visibleDevelopment.map(x=>[x.id,x.faculty,x.department,x.category,x.title,x.organiser,x.startDate,x.endDate,x.hours,x.status])],
   ['Research',['ID','Faculty','Department','Kind','Title','Venue','Year','DOI','Status'],visibleResearch.map(x=>[x.id,x.faculty,x.department,x.kind,x.title,x.venue,x.year,x.doi,x.status])],
   ['Accreditation_Evidence',['ID','Faculty','Department','Criterion','Title','Submitted','Status','Verified by'],visibleEvidence.map(x=>[x.id,x.faculty,x.department,x.criterion,x.title,x.submitted,x.status,x.verifiedBy||''])]
  ] as [string,string[],(string|number)[][]][];
  rows.forEach(([name,headers,data])=>exportCsv('SIA_'+name+'_Report.csv',headers,data));
  setMessage('Seven CSV reports exported using the current role and department filters.');
 };
 return <section className="module-page">
  <div className="page-heading"><div><div className="eyebrow">INSTITUTIONAL INSIGHTS · {role.toUpperCase()}</div><h1>{isFaculty?'My Reports':isHod?'Department Reports':'Reports & Analytics'}</h1><p>Transparent operational summaries generated from the records stored in this browser.</p></div><div className="heading-actions"><button className="secondary" onClick={()=>window.print()}><FileText size={15}/> Print report</button><button className="primary" onClick={exportAll}><FileText size={15}/> Export all CSVs</button></div></div>
  <div className="notice"><span className="notice-dot"/><div><b>Local demo analytics</b><small>Reports use browser-local sample records, not live college data. Chairman has read-only reporting access. HOD and Faculty views are scoped to their demo department or profile.</small></div></div>
  <article className="surface academic-controls">
   <div><div className="eyebrow">REPORT PARAMETERS</div><h3>Filter report scope</h3><p>{reportNote}</p></div>
   <label>Academic year<select value={academicYear} onChange={e=>setAcademicYear(e.target.value)}>{['2025–26','2026–27','2027–28'].map(x=><option key={x}>{x}</option>)}</select></label>
   <label>Semester<select value={semester} onChange={e=>setSemester(e.target.value)}>{['All semesters',...Array.from({length:6},(_,i)=>'Semester '+(i+1))].map(x=><option key={x}>{x}</option>)}</select></label>
   {!isFaculty&&<label>Department<select value={department} onChange={e=>{setDepartment(e.target.value);setPerson('All faculty')}}>{(isHod?['Information Technology']:['All departments',...departments.map(d=>d.name)]).map(x=><option key={x}>{x}</option>)}</select></label>}
   {!isFaculty&&<label>Faculty member<select value={person} onChange={e=>setPerson(e.target.value)}><option>All faculty</option>{scopeFaculty.filter(f=>visibleDepartment==='All departments'||f.department===visibleDepartment).map(f=><option key={f.id}>{f.name}</option>)}</select></label>}
  </article>
  {message&&<div className="module-feedback" role="status">{message}</div>}
  <div className="module-stats">
   <article className="kpi"><span>Faculty records</span><strong>{visibleFaculty.length}</strong><small>In selected scope</small></article>
   <article className="kpi"><span>Assigned teaching hours</span><strong>{sum(visibleWork.map(x=>x.assigned))}</strong><small>Weekly allocation total</small></article>
   <article className="kpi"><span>Completed teaching hours</span><strong>{sum(visibleWork.map(x=>x.completed))}</strong><small>Recorded completion total</small></article>
   <article className="kpi"><span>Approved extra hours</span><strong>{sum(visibleWork.map(x=>x.approvedExtra))}</strong><small>Approved workload total</small></article>
   <article className="kpi"><span>Pending leave</span><strong>{pendingLeaves}</strong><small>Awaiting review</small></article>
   <article className="kpi"><span>Present attendance</span><strong>{presentCount}/{visibleAttendance.length}</strong><small>Present entries in register</small></article>
   <article className="kpi"><span>Development activities</span><strong>{visibleDevelopment.length}</strong><small>Faculty portfolio entries</small></article>
   <article className="kpi"><span>Research records</span><strong>{visibleResearch.length}</strong><small>Publications and research</small></article>
   <article className="kpi"><span>Verified evidence</span><strong>{visibleEvidence.filter(x=>x.status==='Verified').length}</strong><small>Accreditation records</small></article>
  </div>
  <article className="surface"><div className="panel-heading"><div><h3>Department workload summary</h3><p>Assigned and completed hours, compared with the 16-hour standard.</p></div><ChartNoAxesCombined size={18}/></div>
   <div className="table-wrap"><table><thead><tr><th>DEPARTMENT</th><th>FACULTY</th><th>ASSIGNED</th><th>COMPLETED</th><th>APPROVED EXTRA</th><th>COMPLETION</th></tr></thead><tbody>{Array.from(new Set(visibleWork.map(x=>x.department))).map(dept=>{const rows=visibleWork.filter(x=>x.department===dept);const assigned=sum(rows.map(x=>x.assigned));const completed=sum(rows.map(x=>x.completed));return <tr key={dept}><td><b>{dept}</b></td><td>{rows.length}</td><td>{assigned} hrs</td><td>{completed} hrs</td><td>{sum(rows.map(x=>x.approvedExtra))} hrs</td><td>{assigned?Math.round(completed/assigned*100):0}%</td></tr>})}{!visibleWork.length&&<tr><td colSpan={6} className="empty-state">No workload records in this scope.</td></tr>}</tbody></table></div>
  </article>
  <div className="module-columns">
   <article className="surface"><div className="panel-heading"><div><h3>Leave & attendance</h3><p>Current register counts</p></div><CalendarDays size={18}/></div><div className="rule-list"><div><b>{visibleLeaves.length} leave requests</b><span>{pendingLeaves} pending · {visibleLeaves.filter(x=>x.status==='Approved').length} approved · {visibleLeaves.filter(x=>x.status==='Rejected').length} rejected</span></div><div><b>{visibleAttendance.length} attendance entries</b><span>{presentCount} present · {visibleAttendance.filter(x=>x.status==='Absent').length} absent · {visibleAttendance.filter(x=>x.status==='On Leave').length} on leave · {visibleAttendance.filter(x=>x.status==='Late').length} late</span></div></div></article>
   <article className="surface"><div className="panel-heading"><div><h3>Faculty development & quality</h3><p>Professional and accreditation records</p></div><Award size={18}/></div><div className="rule-list"><div><b>{visibleDevelopment.length} development activities</b><span>{visibleDevelopment.filter(x=>x.status==='Verified').length} verified · {visibleDevelopment.filter(x=>x.status==='Submitted').length} submitted</span></div><div><b>{visibleResearch.length} research records</b><span>{visibleEvidence.filter(x=>x.status==='Verified').length} verified evidence · {visibleEvidence.filter(x=>x.status==='Pending').length} pending evidence</span></div></div></article>
  </div>
  <article className="surface"><div className="module-toolbar"><div><h3>Export individual datasets</h3><p>CSV files are Excel-compatible. Exports respect the selected role, department and faculty scope.</p></div></div><div className="quick-actions">
   <button className="quick-action" onClick={()=>exportCsv('SIA_Faculty_Report.csv',['Faculty ID','Name','Email','Department','Designation','Status'],visibleFaculty.map(x=>[x.id,x.name,x.email,x.department,x.designation,x.status]))}><span><Users size={17}/></span><b>Faculty CSV</b><span className="quick-arrow">↓</span></button>
   <button className="quick-action" onClick={()=>exportCsv('SIA_Workload_Report.csv',['ID','Faculty','Department','Assigned','Completed','Approved extra'],visibleWork.map(x=>[x.id,x.faculty,x.department,x.assigned,x.completed,x.approvedExtra]))}><span><BookOpen size={17}/></span><b>Workload CSV</b><span className="quick-arrow">↓</span></button>
   <button className="quick-action" onClick={()=>exportCsv('SIA_Leave_Report.csv',['ID','Faculty','Department','Type','From','To','Days','Reason','Status'],visibleLeaves.map(x=>[x.id,x.faculty,x.department,x.type,x.from,x.to,x.days,x.reason,x.status]))}><span><CalendarDays size={17}/></span><b>Leave CSV</b><span className="quick-arrow">↓</span></button>
   <button className="quick-action" onClick={()=>exportCsv('SIA_Attendance_Report.csv',['ID','Date','Faculty','Department','Status','Note'],visibleAttendance.map(x=>[x.id,x.date,x.faculty,x.department,x.status,x.note]))}><span><UserCheck size={17}/></span><b>Attendance CSV</b><span className="quick-arrow">↓</span></button>
   <button className="quick-action" onClick={()=>exportCsv('SIA_Development_Report.csv',['ID','Faculty','Department','Category','Title','Organiser','Start','End','Hours','Status'],visibleDevelopment.map(x=>[x.id,x.faculty,x.department,x.category,x.title,x.organiser,x.startDate,x.endDate,x.hours,x.status]))}><span><Award size={17}/></span><b>Development CSV</b><span className="quick-arrow">↓</span></button>
   <button className="quick-action" onClick={()=>exportCsv('SIA_Research_Report.csv',['ID','Faculty','Department','Kind','Title','Venue','Year','DOI','Status'],visibleResearch.map(x=>[x.id,x.faculty,x.department,x.kind,x.title,x.venue,x.year,x.doi,x.status]))}><span><BookOpen size={17}/></span><b>Research CSV</b><span className="quick-arrow">↓</span></button>
   <button className="quick-action" onClick={()=>exportCsv('SIA_Accreditation_Evidence_Report.csv',['ID','Faculty','Department','Criterion','Title','Submitted','Status','Verified by'],visibleEvidence.map(x=>[x.id,x.faculty,x.department,x.criterion,x.title,x.submitted,x.status,x.verifiedBy||'']))}><span><ShieldCheck size={17}/></span><b>Evidence CSV</b><span className="quick-arrow">↓</span></button>
  </div></article>
 </section>;
}


type AssistantMessage={from:'assistant'|'user';text:string};
function ERPassistantModule({role}:{role:Role}) {
 const [question,setQuestion]=useState('');
 const [messages,setMessages]=useState<AssistantMessage[]>([{from:'assistant',text:'Hello! I am the SIA ERP Assistant. Ask about workload, timetable, leave, attendance, faculty development, research or accreditation evidence. I am read-only and cannot change or approve anything.'}]);
 const ownName='Dr. Meera Shah'; const ownDepartment='Information Technology';
 const [work]=useState<WorkRecord[]>(()=>readDemo('sia-workload-records',initialWork));
 const [slots]=useState<TimetableRecord[]>(()=>readDemo('sia-timetable-records',initialTimetable));
 const [leaves]=useState<LeaveRecord[]>(()=>readDemo('sia-leave-records',initialLeaves));
 const [attendance]=useState<AttendanceRecord[]>(()=>readDemo('sia-attendance-records',initialAttendance));
 const [development]=useState<DevelopmentRecord[]>(()=>readDemo('sia-development-records',initialDevelopment));
 const [research]=useState<ResearchRecord[]>(()=>readDemo('sia-research-records',initialResearch));
 const [evidence]=useState<AccreditationEvidence[]>(()=>readDemo('sia-iqac-evidence',initialEvidence));
 const scoped=(name:string,dept:string)=>role==='Faculty'?name===ownName:role==='HOD'?dept===ownDepartment:true;
 const w=work.filter(x=>scoped(x.faculty,x.department));
 const t=slots.filter(x=>scoped(x.faculty,initialFaculty.find(f=>f.name===x.faculty)?.department||''));
 const l=leaves.filter(x=>scoped(x.faculty,x.department));
 const a=attendance.filter(x=>scoped(x.faculty,x.department));
 const d=development.filter(x=>scoped(x.faculty,x.department));
 const r=research.filter(x=>scoped(x.faculty,x.department));
 const e=evidence.filter(x=>scoped(x.faculty,x.department));
 const sum=(values:number[])=>values.reduce((n,x)=>n+x,0);
 const answer=(raw:string)=>{
  const q=raw.toLowerCase();
  const prefix=role==='Faculty'?'Your personal':role==='HOD'?'Your Information Technology department':'Institution-wide';
  if(/workload|teaching hour|assigned hour|completed hour|extra hour/.test(q)) return prefix+' workload: '+sum(w.map(x=>x.assigned))+' assigned hours, '+sum(w.map(x=>x.completed))+' completed hours and '+sum(w.map(x=>x.approvedExtra))+' approved extra hours across '+w.length+' workload records. '+(w.map(x=>x.faculty+': '+x.completed+'/'+x.assigned+' hours').join('; ')||'No matching records.');
  if(/timetable|class|schedule|period/.test(q)){const upcoming=t.filter(x=>x.status==='Scheduled');return prefix+' timetable contains '+t.length+' sessions: '+upcoming.length+' marked Scheduled and '+t.filter(x=>x.status==='Completed').length+' marked Completed. '+(upcoming.slice(0,6).map(x=>x.day+' '+x.start+'-'+x.end+': '+x.subject+', '+x.className+', '+x.room+' ('+x.faculty+')').join('; ')||'No scheduled sessions in this scope.');}
  if(/leave|vacation|absence|pending request/.test(q)) return prefix+' leave register: '+l.length+' requests total; '+l.filter(x=>x.status==='Pending').length+' pending, '+l.filter(x=>x.status==='Approved').length+' approved and '+l.filter(x=>x.status==='Rejected').length+' rejected. '+(l.map(x=>x.faculty+': '+x.type+', '+x.from+' to '+x.to+', '+x.status).join('; ')||'No leave records.');
  if(/attendance|present|absent|late/.test(q)) return prefix+' attendance register has '+a.length+' entries: '+a.filter(x=>x.status==='Present').length+' Present, '+a.filter(x=>x.status==='Absent').length+' Absent, '+a.filter(x=>x.status==='On Leave').length+' On Leave and '+a.filter(x=>x.status==='Late').length+' Late.';
  if(/development|fdp|workshop|conference|training/.test(q)) return prefix+' faculty development portfolio contains '+d.length+' activities: '+d.filter(x=>x.status==='Verified').length+' Verified, '+d.filter(x=>x.status==='Submitted').length+' Submitted and '+d.filter(x=>x.status==='Draft').length+' Draft. '+(d.map(x=>x.faculty+': '+x.title+' ('+x.category+', '+x.status+')').join('; ')||'No development records.');
  if(/research|publication|paper|patent/.test(q)) return prefix+' research register contains '+r.length+' records. '+(r.map(x=>x.faculty+': '+x.title+' ('+x.kind+', '+x.year+', '+x.status+')').join('; ')||'No research records.');
  if(/evidence|accreditation|criterion|naac/.test(q)) return prefix+' accreditation evidence register contains '+e.length+' records: '+e.filter(x=>x.status==='Verified').length+' Verified, '+e.filter(x=>x.status==='Pending').length+' Pending and '+e.filter(x=>x.status==='Rejected').length+' Rejected. '+(e.map(x=>x.title+' ('+x.criterion+', '+x.status+')').join('; ')||'No evidence records.');
  if(/help|what can you|capabilit/.test(q)) return 'Ask about workload, timetable, leave request status, attendance, faculty development, research publications or accreditation evidence. I only retrieve records visible to your role. I cannot approve, edit, delete, assign or submit anything.';
  return 'I could not match that question to a supported ERP dataset. Try workload, timetable, leave, attendance, faculty development, research or accreditation evidence. I only answer from local demo records available in your role scope.';
 };
 const send=(ev:FormEvent<HTMLFormElement>)=>{ev.preventDefault();const q=question.trim();if(!q)return;setMessages(prev=>[...prev,{from:'user',text:q},{from:'assistant',text:answer(q)}]);setQuestion('');};
 const suggestions=['Show workload summary','Any pending leave requests?','Summarise my timetable','Show accreditation evidence'];
 return <section className="module-page">
  <div className="page-heading"><div><div className="eyebrow">READ-ONLY KNOWLEDGE ASSISTANT · {role.toUpperCase()}</div><h1>ERP Assistant</h1><p>Ask questions about ERP records available in your current role workspace.</p></div></div>
  <div className="notice"><span className="notice-dot"/><div><b>Read-only · Role-scoped · Demo data</b><small>{role==='Faculty'?'You can only retrieve your own demo records.':role==='HOD'?'You can only retrieve Information Technology department demo records.':'You can retrieve institution-wide demo records.'} This preview uses browser-local records. It does not call an external AI service or change data.</small></div></div>
  <article className="surface" style={{maxWidth:900,margin:'0 auto'}}>
   <div className="panel-heading"><div><h3><Bot size={18} style={{verticalAlign:'middle',marginRight:8}}/>SIA ERP Assistant</h3><p>Grounded answers from supported local ERP registers</p></div><span className="status green">Read only</span></div>
   <div style={{display:'flex',flexDirection:'column',gap:12,minHeight:300,maxHeight:460,overflowY:'auto',padding:'16px 4px'}} aria-live="polite">
    {messages.map((m,i)=><div key={i} style={{alignSelf:m.from==='user'?'flex-end':'flex-start',maxWidth:'88%',background:m.from==='user'?'var(--accent-soft)':'var(--surface-2)',border:'1px solid var(--border)',borderRadius:14,padding:'12px 14px',whiteSpace:'pre-wrap',lineHeight:1.55}}><small style={{display:'block',fontWeight:700,marginBottom:5,color:'var(--text-muted)'}}>{m.from==='user'?'You':'SIA Assistant'}</small>{m.text}</div>)}
   </div>
   <div style={{display:'flex',flexWrap:'wrap',gap:8,padding:'12px 0'}}>{suggestions.map(x=><button type="button" className="secondary small" key={x} onClick={()=>setQuestion(x)}>{x}</button>)}</div>
   <form onSubmit={send} style={{display:'flex',gap:10,alignItems:'center',borderTop:'1px solid var(--border)',paddingTop:14}}>
    <input aria-label="Ask the ERP Assistant" value={question} onChange={ev=>setQuestion(ev.target.value)} placeholder="Ask about workload, leave, timetable..." style={{flex:1,minWidth:0}}/>
    <button className="primary" type="submit" disabled={!question.trim()}><Send size={15}/> Ask</button>
   </form>
   <p style={{fontSize:12,color:'var(--text-muted)',marginTop:12}}>Demo limitation: answers use simple topic matching over local sample records. Secure server-side permissions and real language-model integration are reserved for the backend phase.</p>
  </article>
 </section>;
}


function DepartmentPerformanceModule({role}:{role:Role}) {
 const isChairman=role==='Chairman';
 const departments=[
  {name:'Information Technology',hod:'Dr. Meera Shah',faculty:18,assigned:312,completed:262,development:78,evidence:82,status:'On track'},
  {name:'Computer Science',hod:'Mr. Sameer Khan',faculty:16,assigned:286,completed:217,development:64,evidence:70,status:'Review due'},
  {name:'Commerce',hod:'Dr. Neha Kulkarni',faculty:14,assigned:241,completed:164,development:72,evidence:76,status:'On track'},
  {name:'Management Studies',hod:'To be assigned',faculty:12,assigned:198,completed:117,development:55,evidence:58,status:'Report pending'}
 ];
 const [selected,setSelected]=useState('All departments');
 const [metric,setMetric]=useState<'Teaching completion'|'FDP participation'|'Evidence readiness'>('Teaching completion');
 const visible=departments.filter(d=>selected==='All departments'||d.name===selected);
 const metricValue=(d:typeof departments[number])=>metric==='Teaching completion'?Math.round(d.completed/d.assigned*100):metric==='FDP participation'?d.development:d.evidence;
 const average=Math.round(visible.reduce((sum,d)=>sum+metricValue(d),0)/(visible.length||1));
 return <section className="module-page">
  <div className="page-heading"><div><div className="eyebrow">{isChairman?'GOVERNANCE · DEPARTMENT COMPARISON':'ACADEMIC LEADERSHIP · DEPARTMENT REVIEW'}</div><h1>Department Performance</h1><p>{isChairman?'Compare department-level indicators to support strategic oversight and governance discussions.':'Review department-level teaching progress, faculty development and accreditation evidence readiness.'}</p></div></div>
  <div className="notice"><span className="notice-dot"/><div><b>Illustrative demonstration data</b><small>All department figures and statuses are sample values for interface testing. They are not verified institutional performance results.</small></div></div>
  <div className="kpi-grid">
   {[{label:'Departments in view',value:String(visible.length).padStart(2,'0'),note:'Sample department records',icon:Building2},{label:'Average selected indicator',value:average+'%',note:metric,icon:ChartNoAxesCombined},{label:'Faculty represented',value:String(visible.reduce((sum,d)=>sum+d.faculty,0)),note:'Sample faculty count',icon:Users},{label:'Departments needing follow-up',value:String(visible.filter(d=>d.status!=='On track').length).padStart(2,'0'),note:'Based on sample status labels',icon:ClipboardCheck}].map(item=>{const Icon=item.icon;return <article className="kpi" key={item.label}><div className="kpi-top"><span>{item.label}</span><div className="kpi-icon"><Icon size={18}/></div></div><strong>{item.value}</strong><small>{item.note}</small><div className="kpi-line"><span style={{width:'68%'}}/></div></article>})}
  </div>
  <article className="surface" style={{marginBottom:20}}>
   <div className="panel-heading"><div><h3>Performance comparison</h3><p>Choose an indicator and department scope to update the comparison.</p></div><ChartNoAxesCombined size={18}/></div>
   <div style={{display:'flex',gap:12,flexWrap:'wrap',marginBottom:20}}>
    <label className="auth-label">Indicator<select value={metric} onChange={e=>setMetric(e.target.value as typeof metric)}><option>Teaching completion</option><option>FDP participation</option><option>Evidence readiness</option></select></label>
    <label className="auth-label">Department<select value={selected} onChange={e=>setSelected(e.target.value)}><option>All departments</option>{departments.map(d=><option key={d.name}>{d.name}</option>)}</select></label>
   </div>
   {visible.map(d=><div className="dept-row" key={d.name}><div><b>{d.name}</b><small>{d.faculty} sample faculty · {d.hod}</small></div><strong>{metricValue(d)}%</strong><div className="progress"><span style={{width:metricValue(d)+'%'}}/></div></div>)}
  </article>
  <article className="surface table-panel"><div className="panel-heading"><div><h3>Department performance register</h3><p>Teaching totals, faculty development and evidence indicators</p></div><span className="status blue">Sample</span></div><div className="table-wrap"><table><thead><tr><th>DEPARTMENT</th><th>HOD</th><th>FACULTY</th><th>TEACHING</th><th>FDP</th><th>EVIDENCE</th><th>STATUS</th></tr></thead><tbody>{visible.map(d=><tr key={d.name}><td><b>{d.name}</b></td><td>{d.hod}</td><td>{d.faculty}</td><td>{d.completed}/{d.assigned} hrs</td><td>{d.development}%</td><td>{d.evidence}%</td><td><span className={'status '+(d.status==='On track'?'green':d.status==='Review due'?'amber':'blue')}>{d.status}</span></td></tr>)}</tbody></table></div></article>
  <div className="surface" style={{padding:20,marginTop:20}}><b>{isChairman?'Governance interpretation':'Principal review guidance'}</b><p style={{margin:'6px 0 0',fontSize:13,color:'var(--text-muted)',lineHeight:1.6}}>{isChairman?'Use comparisons to identify institution-wide patterns and request verified reports through the appropriate academic leadership channels. This view does not expose individual faculty records or operational approval controls.':'Use the department register to identify reporting gaps and coordinate follow-up with HODs. Confirm all figures against approved source records before making academic or staffing decisions.'}</p></div>
 </section>;
}


function InstitutionalOverviewModule({role}:{role:Role}) {
 const isChairman=role==='Chairman';
 const departments=[
  {name:'Information Technology',faculty:18,progress:84,attention:'On track'},
  {name:'Computer Science',faculty:16,progress:76,attention:'Review due'},
  {name:'Commerce',faculty:14,progress:68,attention:'On track'},
  {name:'Management Studies',faculty:12,progress:59,attention:'Report pending'}
 ];
 const priorities=isChairman?[
  {title:'Academic quality and outcomes',detail:'Review institution-level academic performance and evidence of improvement.',owner:'Governance oversight',status:'Strategic'},
  {title:'Faculty capacity and development',detail:'Review faculty strength, development participation and long-term capability.',owner:'Institution-wide',status:'Monitor'},
  {title:'Institutional risk and compliance',detail:'Review unresolved governance items and accreditation evidence readiness.',owner:'Management review',status:'Monitor'}
 ]:[
  {title:'Department reporting completion',detail:'Follow up with departments whose workload or quality reports are still pending.',owner:'Principal office',status:'Follow up'},
  {title:'Faculty development participation',detail:'Review participation records and identify departments needing support.',owner:'Academic leadership',status:'Review'},
  {title:'Pending academic approvals',detail:'Review escalated workload, leave and academic-operation decisions.',owner:'Principal office',status:'Action'}
 ];
 return <section className="module-page">
  <div className="page-heading"><div><div className="eyebrow">{isChairman?'GOVERNANCE · INSTITUTION-WIDE VIEW':'ACADEMIC LEADERSHIP · INSTITUTION-WIDE VIEW'}</div><h1>Institutional Overview</h1><p>{isChairman?'A strategic governance snapshot of institutional capacity, academic operations and areas requiring oversight.':'A consolidated view of institutional academic operations, department reporting and leadership follow-ups.'}</p></div></div>
  <div className="notice"><span className="notice-dot"/><div><b>Illustrative demonstration data</b><small>All figures, department statuses and priorities on this screen are sample content for interface review. They are not verified college records or live performance measures.</small></div></div>
  <div className="kpi-grid">
   {[{label:'Departments represented',value:'08',note:'Illustrative institution profile',icon:Building2},{label:'Faculty strength',value:'86',note:'Sample faculty total',icon:Users},{label:'Weekly teaching hours',value:'1,248',note:'Sample reported hours',icon:BookOpen},{label:isChairman?'Governance items':'Leadership follow-ups',value:'05',note:'Sample items for review',icon:ClipboardCheck}].map(item=>{const Icon=item.icon;return <article className="kpi" key={item.label}><div className="kpi-top"><span>{item.label}</span><div className="kpi-icon"><Icon size={18}/></div></div><strong>{item.value}</strong><small>{item.note}</small><div className="kpi-line"><span style={{width:'68%'}}/></div></article>})}
  </div>
  <div className="content-grid">
   <article className="surface"><div className="panel-heading"><div><h3>Department reporting snapshot</h3><p>Sample weekly teaching progress by department</p></div><ChartNoAxesCombined size={18}/></div>
    {departments.map(d=><div className="dept-row" key={d.name}><div><b>{d.name}</b><small>{d.faculty} sample faculty · {d.attention}</small></div><strong>{d.progress}%</strong><div className="progress"><span style={{width:d.progress+'%'}}/></div></div>)}
   </article>
   <article className="surface"><div className="panel-heading"><div><h3>{isChairman?'Governance perspective':'Principal’s review priorities'}</h3><p>{isChairman?'Longer-term institutional oversight areas':'Operational items for academic leadership follow-up'}</p></div><ShieldCheck size={18}/></div>
    {priorities.map((p,i)=><div className="activity-row" key={p.title}><div className={'activity-icon tone-'+(i%4)}>{i===0?<GraduationCap size={16}/>:i===1?<Users size={16}/>:<FileText size={16}/>}</div><div><b>{p.title}</b><small>{p.detail}</small><small>{p.owner}</small></div><span>{p.status}</span></div>)}
   </article>
  </div>
  <article className="surface table-panel"><div className="panel-heading"><div><h3>Department status register</h3><p>Illustrative summary for leadership discussion</p></div><span className="status blue">Sample</span></div><div className="table-wrap"><table><thead><tr><th>DEPARTMENT</th><th>FACULTY</th><th>TEACHING PROGRESS</th><th>STATUS</th></tr></thead><tbody>{departments.map(d=><tr key={d.name}><td><b>{d.name}</b></td><td>{d.faculty}</td><td>{d.progress}%</td><td><span className={'status '+(d.attention==='On track'?'green':d.attention==='Review due'?'amber':'blue')}>{d.attention}</span></td></tr>)}</tbody></table></div></article>
  <div className="surface" style={{padding:20,display:'flex',gap:14,alignItems:'flex-start'}}><div className="kpi-icon"><Activity size={18}/></div><div><b>{isChairman?'Governance note':'Leadership note'}</b><p style={{margin:'6px 0 0',color:'var(--text-muted)',fontSize:13,lineHeight:1.6}}>{isChairman?'Use this view for strategic oversight and institutional questions. Operational approvals and individual faculty records remain outside the Chairman workspace.':'Use this view to identify reporting gaps and coordinate follow-up with departments. Detailed approvals and source records remain in their respective modules.'}</p></div></div>
 </section>;
}


type SystemSettings = { academicYear:string; semester:string; weeklyHours:number; sessionTimeout:number; emailNotifications:boolean; approvalAlerts:boolean; maintenanceMode:boolean };
const defaultSystemSettings:SystemSettings={academicYear:'2026–27',semester:'Semester 1',weeklyHours:16,sessionTimeout:30,emailNotifications:true,approvalAlerts:true,maintenanceMode:false};
function SystemSettingsModule() {
 const [settings,setSettings]=useState<SystemSettings>(()=>readDemo('sia-system-settings',defaultSystemSettings));
 const [message,setMessage]=useState('');
 const [saved,setSaved]=useState(false);
 const update=<K extends keyof SystemSettings>(key:K,value:SystemSettings[K])=>{setSettings(current=>({...current,[key]:value}));setSaved(false);};
 const save=(event:FormEvent<HTMLFormElement>)=>{event.preventDefault();try{localStorage.setItem('sia-system-settings',JSON.stringify(settings));setMessage('Settings saved in this browser demo.');setSaved(true);}catch{setMessage('Unable to save settings. Browser storage may be unavailable or full.');}};
 const reset=()=>{setSettings(defaultSystemSettings);try{localStorage.removeItem('sia-system-settings');}catch{}setSaved(false);setMessage('Demo settings restored to their defaults.');};
 return <section className="module-page">
  <div className="page-heading"><div><div className="eyebrow">ADMINISTRATION · SYSTEM CONTROL</div><h1>System Settings</h1><p>Configure academic defaults, workload parameters and workspace preferences.</p></div></div>
  <div className="notice"><span className="notice-dot"/><div><b>Demonstration settings only</b><small>These preferences are stored in this browser. They do not change server configuration, user permissions, security policies or official college records.</small></div></div>
  <form onSubmit={save}>
   <article className="surface" style={{marginBottom:20}}>
    <div className="panel-heading"><div><h3>Academic defaults</h3><p>Set the default academic period used by the ERP workspace.</p></div><CalendarDays size={18}/></div>
    <div style={{display:'grid',gridTemplateColumns:'repeat(auto-fit,minmax(220px,1fr))',gap:14}}>
     <label className="auth-label">Academic year<input value={settings.academicYear} onChange={e=>update('academicYear',e.target.value)} required placeholder="e.g. 2026–27"/></label>
     <label className="auth-label">Current semester<select value={settings.semester} onChange={e=>update('semester',e.target.value)}>{['Semester 1','Semester 2','Semester 3','Semester 4','Semester 5','Semester 6','Annual'].map(x=><option key={x}>{x}</option>)}</select></label>
    </div>
   </article>
   <article className="surface" style={{marginBottom:20}}>
    <div className="panel-heading"><div><h3>Workload parameters</h3><p>Reference value for weekly teaching workload planning.</p></div><BookOpen size={18}/></div>
    <div style={{display:'grid',gridTemplateColumns:'repeat(auto-fit,minmax(220px,1fr))',gap:14}}>
     <label className="auth-label">Standard weekly teaching hours<input type="number" min="1" max="60" value={settings.weeklyHours} onChange={e=>update('weeklyHours',Number(e.target.value))} required/><small style={{color:'var(--text-muted)',fontWeight:400}}>Reference default: 16 hours. Confirm the approved institutional policy before use.</small></label>
     <label className="auth-label">Demo session timeout (minutes)<select value={settings.sessionTimeout} onChange={e=>update('sessionTimeout',Number(e.target.value))}>{[15,30,45,60,120].map(x=><option key={x} value={x}>{x} minutes</option>)}</select><small style={{color:'var(--text-muted)',fontWeight:400}}>Display preference only; it does not enforce session expiry.</small></label>
    </div>
   </article>
   <article className="surface" style={{marginBottom:20}}>
    <div className="panel-heading"><div><h3>Workspace preferences</h3><p>Choose which demo alerts should be displayed when notification workflows are connected.</p></div><Bell size={18}/></div>
    <div style={{display:'grid',gap:16}}>
     <label style={{display:'flex',alignItems:'center',gap:12,cursor:'pointer'}}><input type="checkbox" checked={settings.emailNotifications} onChange={e=>update('emailNotifications',e.target.checked)}/><span><b>Email notification preference</b><small style={{display:'block',color:'var(--text-muted)'}}>Enable the preference for future email notification integration.</small></span></label>
     <label style={{display:'flex',alignItems:'center',gap:12,cursor:'pointer'}}><input type="checkbox" checked={settings.approvalAlerts} onChange={e=>update('approvalAlerts',e.target.checked)}/><span><b>Approval alerts</b><small style={{display:'block',color:'var(--text-muted)'}}>Show a preference for pending approval reminders.</small></span></label>
     <label style={{display:'flex',alignItems:'center',gap:12,cursor:'pointer'}}><input type="checkbox" checked={settings.maintenanceMode} onChange={e=>update('maintenanceMode',e.target.checked)}/><span><b>Maintenance mode indicator</b><small style={{display:'block',color:'var(--text-muted)'}}>Demo flag only; it does not block access or affect other users.</small></span></label>
    </div>
   </article>
   <div style={{display:'flex',gap:10,flexWrap:'wrap',alignItems:'center'}}><button className="primary" type="submit"><CheckCircle2 size={15}/> Save settings</button><button className="secondary" type="button" onClick={reset}>Restore defaults</button>{saved&&<span className="status green">Saved locally</span>}</div>
   {message&&<p role="status" style={{marginTop:12,color:'var(--text-muted)'}}>{message}</p>}
  </form>
 </section>;
}


type TeachingEntry = { id:string; date:string; subject:string; className:string; topic:string; hours:string; status:'Draft'|'Submitted' };
const teachingSeed:TeachingEntry[] = [
 {id:'TR-DEMO-001',date:'2026-12-08',subject:'Database Management Systems',className:'SYBSc IT · Demo',topic:'Relational model',hours:'1',status:'Submitted'},
 {id:'TR-DEMO-002',date:'2026-12-09',subject:'Web Technologies',className:'FYBSc IT · Demo',topic:'HTML forms',hours:'2',status:'Draft'}
];
function TeachingRegisterModule({role}:{role:Role}) {
 const storageKey='sia-teaching-register';
 const [entries,setEntries]=useState<TeachingEntry[]>(()=>readDemo(storageKey,teachingSeed));
 const [date,setDate]=useState('2026-12-11');
 const [subject,setSubject]=useState('');
 const [className,setClassName]=useState('');
 const [topic,setTopic]=useState('');
 const [hours,setHours]=useState('1');
 const [message,setMessage]=useState('');
 const persist=(items:TeachingEntry[])=>{setEntries(items);try{localStorage.setItem(storageKey,JSON.stringify(items));}catch{setMessage('Could not save in this browser. Storage may be unavailable or full.');}};
 const visible=role==='Faculty'?entries:entries;
 const add=(event:FormEvent<HTMLFormElement>)=>{event.preventDefault();if(!subject.trim()||!className.trim()||!topic.trim()){setMessage('Complete subject, class and topic before saving.');return;}const item:TeachingEntry={id:'TR-'+Date.now(),date,subject:subject.trim(),className:className.trim(),topic:topic.trim(),hours,status:'Draft'};persist([item,...entries]);setSubject('');setClassName('');setTopic('');setHours('1');setMessage('Draft entry saved in this browser. Submit it when it is ready for review.');};
 const updateStatus=(id:string,status:TeachingEntry['status'])=>{persist(entries.map(x=>x.id===id?{...x,status}:x));setMessage(status==='Submitted'?'Entry marked as submitted in this demo.':'Entry returned to draft.');};
 return <section className="module-page">
  <div className="page-heading"><div><div className="eyebrow">ACADEMIC OPERATIONS · {role.toUpperCase()}</div><h1>Teaching Register</h1><p>Record teaching sessions, topics covered and teaching hours for review.</p></div></div>
  <div className="notice"><span className="notice-dot"/><div><b>Demonstration data only</b><small>Entries are stored in this browser. They are not official attendance or workload records and are not sent to the college.</small></div></div>
  <article className="surface" style={{marginBottom:20}}>
   <div className="panel-heading"><div><h3>New teaching entry</h3><p>Capture the session details while the official data workflow is being prepared.</p></div><ClipboardCheck size={18}/></div>
   <form onSubmit={add} style={{display:'grid',gridTemplateColumns:'repeat(auto-fit,minmax(190px,1fr))',gap:14}}>
    <label className="auth-label">Session date<input type="date" value={date} onChange={e=>setDate(e.target.value)} required/></label>
    <label className="auth-label">Subject<input value={subject} onChange={e=>setSubject(e.target.value)} placeholder="Subject name" required/></label>
    <label className="auth-label">Class / division<input value={className} onChange={e=>setClassName(e.target.value)} placeholder="e.g. FY class · Demo" required/></label>
    <label className="auth-label">Topic covered<input value={topic} onChange={e=>setTopic(e.target.value)} placeholder="Topic or unit" required/></label>
    <label className="auth-label">Teaching hours<select value={hours} onChange={e=>setHours(e.target.value)}><option value="1">1 hour</option><option value="2">2 hours</option><option value="3">3 hours</option><option value="4">4 hours</option></select></label>
    <div style={{display:'flex',alignItems:'end'}}><button className="primary" type="submit"><ClipboardCheck size={15}/> Save draft</button></div>
   </form>
   {message&&<p role="status" style={{marginTop:12,color:'var(--text-muted)'}}>{message}</p>}
  </article>
  <article className="surface table-panel">
   <div className="panel-heading"><div><h3>{role==='Faculty'?'My teaching entries':'Department teaching register'}</h3><p>{visible.length} demonstration entries · Draft entries can be edited by adding a new entry; submission is simulated.</p></div><span className="status blue">Demo</span></div>
   <div className="table-wrap"><table><thead><tr><th>DATE</th><th>SUBJECT / CLASS</th><th>TOPIC COVERED</th><th>HOURS</th><th>STATUS</th><th>ACTION</th></tr></thead><tbody>
    {visible.map(x=><tr key={x.id}><td>{x.date}</td><td><b>{x.subject}</b><small className="cell-subtitle">{x.className}</small></td><td>{x.topic}</td><td>{x.hours}</td><td><span className={'status '+(x.status==='Submitted'?'green':'amber')}>{x.status}</span></td><td>{x.status==='Draft'?<button className="secondary small" type="button" onClick={()=>updateStatus(x.id,'Submitted')}>Submit</button>:<span className="cell-subtitle">Submitted (demo)</span>}</td></tr>)}
    {visible.length===0&&<tr><td colSpan={6} className="empty-state">No teaching entries yet. Add the first draft above.</td></tr>}
   </tbody></table></div>
  </article>
 </section>;
}


function HelpSupportModule({role,onNavigate}:{role:Role;onNavigate:(page:string)=>void}) {
 const guides:Record<Role,{title:string;description:string;steps:string[];target:string}[]> = {
  Administrator:[
   {title:'Add or update a faculty member',description:'Maintain faculty profiles and department details.',steps:['Open Faculty Directory.','Choose Add Faculty or Edit beside a record.','Enter the details and select Save.'],target:'Faculty Directory'},
   {title:'Manage departments and subjects',description:'Keep the college structure organised.',steps:['Open Departments to add or update a department.','Open Academic Structure to manage programmes and subjects.','Check the details before saving.'],target:'Departments'},
   {title:'Review pending requests',description:'Check requests that need an authorised decision.',steps:['Open Approvals.','Read the request and supporting details.','Choose the appropriate action only if you are authorised.'],target:'Approvals'}
  ],
  Principal:[
   {title:'Review institutional performance',description:'See college-wide summaries and department progress.',steps:['Open Institutional Overview.','Review the department reporting snapshot.','Open Department Performance for comparisons.'],target:'Institutional Overview'},
   {title:'Review approvals',description:'Find requests routed for Principal review.',steps:['Open Approvals.','Read the request details and previous actions.','Approve or reject only within your authority.'],target:'Approvals'},
   {title:'Open reports',description:'View available academic and quality summaries.',steps:['Open Reports.','Choose the report you need.','Use the available export option.'],target:'Reports'}
  ],
  Chairman:[
   {title:'View institutional overview',description:'Review high-level institutional information.',steps:['Open Institutional Overview.','Review the summary and priorities.','Use Department Performance for department-level comparisons.'],target:'Institutional Overview'},
   {title:'Compare department performance',description:'Understand reporting progress across departments.',steps:['Open Department Performance.','Choose an indicator.','Select a department or compare the available results.'],target:'Department Performance'},
   {title:'View reports',description:'Open the reports available to your workspace.',steps:['Open Reports.','Select the required report.','Download it if an export is available.'],target:'Reports'}
  ],
  HOD:[
   {title:'View department faculty',description:'Find faculty members assigned to your department.',steps:['Open Department Faculty.','Use the search field to find a person.','Open the relevant record to review details.'],target:'Department Faculty'},
   {title:'Manage workload and timetable',description:'Review teaching allocations and scheduled sessions.',steps:['Open Workload Allocation to review teaching assignments.','Open Timetable to view scheduled classes.','Check warnings before confirming changes.'],target:'Workload Allocation'},
   {title:'Review leave requests',description:'Check department requests that need HOD attention.',steps:['Open Leave Requests.','Review dates and request details.','Take the action available to your role.'],target:'Leave Requests'}
  ],
  Faculty:[
   {title:'Check your timetable and workload',description:'See your scheduled classes and assigned teaching hours.',steps:['Open My Timetable to see scheduled sessions.','Open My Workload to review assigned hours.','Contact your HOD if something looks incorrect.'],target:'My Timetable'},
   {title:'Record a teaching session',description:'Add the topic and hours covered in a class.',steps:['Open Teaching Register.','Enter the session date, subject, class and topic.','Save the draft, then submit it when ready.'],target:'Teaching Register'},
   {title:'Apply for leave',description:'Submit a leave request for review.',steps:['Open Leave & Attendance.','Choose the leave option and enter the required details.','Submit the request and check its status later.'],target:'Leave & Attendance'}
  ]
 };
 const commonTips=['Use the menu on the left to open a module.','Fields marked as required must be completed before saving.','Use Search to find records; try a name, department or ID.','Read confirmation messages after saving or submitting.','If something looks wrong, stop and ask the authorised administrator before changing official information.'];
 return <section className="module-page">
  <div className="page-heading"><div><div className="eyebrow">HELP CENTRE · {role.toUpperCase()} WORKSPACE</div><h1>Help & Support</h1><p>Simple, step-by-step instructions for common tasks. No technical knowledge is required.</p></div></div>
  <div className="notice"><span className="notice-dot"/><div><b>Getting started</b><small>Choose a task below. The Open module button takes you directly to the relevant page.</small></div></div>
  <div className="section-title"><div><h2>Common tasks</h2><p>Instructions for the workspace you are using</p></div></div>
  <div className="content-grid">
   {guides[role].map((guide,i)=><article className="surface" key={guide.title}>
    <div className="panel-heading"><div><h3>{guide.title}</h3><p>{guide.description}</p></div><span className="kpi-icon">{i+1}</span></div>
    <ol style={{paddingLeft:20,margin:'4px 0 18px',color:'var(--text-muted)',fontSize:13,lineHeight:1.9}}>{guide.steps.map(step=><li key={step}>{step}</li>)}</ol>
    <button className="primary" type="button" onClick={()=>onNavigate(guide.target)}>Open module <ArrowRight size={15}/></button>
   </article>)}
  </div>
  <article className="surface" style={{marginTop:20}}>
   <div className="panel-heading"><div><h3>Helpful tips</h3><p>Keep these points in mind while using the ERP.</p></div><LifeBuoy size={18}/></div>
   <ul style={{paddingLeft:20,margin:0,color:'var(--text-muted)',fontSize:13,lineHeight:2}}>{commonTips.map(tip=><li key={tip}>{tip}</li>)}</ul>
  </article>
  <div className="surface" style={{marginTop:20,padding:18}}>
   <b>Need help with something else?</b>
   <p style={{margin:'6px 0 12px',color:'var(--text-muted)',fontSize:13}}>Contact the college's authorised ERP administrator or the person responsible for the relevant department. Do not share passwords.</p>
   <button className="secondary" type="button" onClick={()=>onNavigate('Overview')}>Back to dashboard</button>
  </div>
 </section>;
}

const isAdminRoute=window.location.pathname.replace(/\/+$/,'')==='/admin';
function loadDemoSession():{role:Role;authenticated:boolean} {
  try {
    const saved=localStorage.getItem('sia-demo-session')||sessionStorage.getItem('sia-demo-session');
    if(saved){
      const parsed=JSON.parse(saved) as {role?:Role};
      if(parsed.role&&Object.prototype.hasOwnProperty.call(workspaces,parsed.role)){
        if(parsed.role==='Administrator'&&!isAdminRoute)return {role:'Faculty',authenticated:false};
        if(isAdminRoute&&parsed.role!=='Administrator')return {role:'Administrator',authenticated:false};
        return {role:parsed.role,authenticated:true};
      }
    }
  } catch {}
  return {role:isAdminRoute?'Administrator':'Faculty',authenticated:false};
}
export default function App() {
  const [initialSession]=useState(loadDemoSession);
  const [role,setRole]=useState<Role>(isAdminRoute?'Administrator':initialSession.role);
  const [page,setPage]=useState('Overview');
  const [dark,setDark]=useState(()=>localStorage.getItem('sia-theme')!=='light');
  const [mobile,setMobile]=useState(false);
  const [query,setQuery]=useState('');
  const [authenticated,setAuthenticated]=useState(initialSession.authenticated);
  const [loginEmail,setLoginEmail]=useState('');
  const [loginPassword,setLoginPassword]=useState('');
  const [showPassword,setShowPassword]=useState(false);
  const [loginMessage,setLoginMessage]=useState('');
  const [rememberDevice,setRememberDevice]=useState(true);
  const [accessMessage,setAccessMessage]=useState('');
  const config=dashboards[role];
  const nav=workspaces[role];
  const isManagementPage=['Faculty Directory','Department Faculty','Departments','Academic Structure'].includes(page);
  const isWorkloadTimetablePage=['Workload Management','Workload Allocation','My Workload','Timetable','My Timetable'].includes(page);
   const isLeaveAttendancePage=['Leave & Attendance','Leave Requests','Leave Administration','Approvals'].includes(page);
  const isDevelopmentPage=['Faculty Development','Faculty Development Records','Accreditation Criteria','Evidence Repository','Quality Reports','My Documents'].includes(page);
  const isReportsPage=['Reports','Department Reports','My Reports'].includes(page);
  const isAssistantPage=page==='ERP Assistant';
  const isTeachingRegisterPage=page==='Teaching Register';
  const isSystemSettingsPage=page==='System Settings'&&role==='Administrator';
  const filteredRows=useMemo(()=>config.rows.filter(r=>!query||(r.primary+' '+r.secondary+' '+r.values.join(' ')).toLowerCase().includes(query.toLowerCase())),[config,query]);
  const toggleTheme=()=>{const next=!dark;setDark(next);localStorage.setItem('sia-theme',next?'dark':'light')};
  const go=(target:string)=>{
    if(!nav.includes(target)&&target!=='Help & Support'){
      setPage('Overview');
      setAccessMessage(`Access restricted: ${role} does not have permission to open ${target}.`);
      setMobile(false);
      return;
    }
    setAccessMessage('');
    setPage(target);
    setMobile(false);
  };
  const handleDemoLogin=(event:FormEvent<HTMLFormElement>)=>{
    event.preventDefault();
    if(!loginEmail.trim()||!loginPassword.trim()){setLoginMessage('Enter an email address and password to continue.');return;}
    if(isAdminRoute&&role!=='Administrator'){setLoginMessage('Administrator access is available only through the admin portal.');return;}
    if(!isAdminRoute&&role==='Administrator'){setLoginMessage('Use the separate /admin portal for Administrator access.');return;}
    setLoginMessage('');
    const demoSession=JSON.stringify({role,email:loginEmail.trim()});
    if(rememberDevice){localStorage.setItem('sia-demo-session',demoSession);sessionStorage.removeItem('sia-demo-session');}
    else{sessionStorage.setItem('sia-demo-session',demoSession);localStorage.removeItem('sia-demo-session');}
    setAuthenticated(true);
    setPage('Overview');
  };
  if(!authenticated) return <div className={'app auth-app '+(dark?'dark':'light')}>
    <section className="auth-showcase">
      <div className="auth-brand"><div className="brand-mark">S</div><div><b>SIA FACULTY ERP</b><small>COLLEGE MANAGEMENT SUITE</small></div></div>
      <div className="auth-hero-content">
        <span className="auth-kicker"><span/> INSTITUTIONAL WORKSPACE</span>
        <h1>One campus.<br/><em>One connected</em><br/>experience.</h1>
        <p>A unified workspace for faculty operations, academic planning and institutional quality at The S.I.A. College of Higher Education.</p>
        <div className="auth-feature-list">
          <div><Users size={17}/><span><b>Faculty & departments</b><small>Keep institutional information organised</small></span></div>
          <div><CalendarDays size={17}/><span><b>Academic operations</b><small>Workload, timetable and leave workflows</small></span></div>
          <div><ShieldCheck size={17}/><span><b>Role-based workspaces</b><small>Purpose-built views for college teams</small></span></div>
        </div>
      </div>
      <div className="auth-footer"><span>THE S.I.A. COLLEGE OF HIGHER EDUCATION</span><span>ERP 2.0 · DEMO PREVIEW</span></div>
      <div className="auth-orb auth-orb-one"/><div className="auth-orb auth-orb-two"/>
    </section>
    <section className="auth-panel">
      <div className="auth-panel-top"><span>{isAdminRoute?'Administrator portal':'Welcome to your workspace'}</span><button className="icon-btn" onClick={toggleTheme} aria-label="Toggle theme">{dark?<Sun size={18}/>:<Moon size={18}/>}</button></div>
      <div className="auth-card">
        <div className="auth-mobile-brand"><div className="brand-mark">S</div><b>SIA FACULTY ERP</b></div>
        <div className="auth-card-icon"><LockKeyhole size={21}/></div>
        <div className="eyebrow">{isAdminRoute?'ADMINISTRATOR ACCESS':'SECURE WORKSPACE ACCESS'}</div>
        <h2>{isAdminRoute?'Administrator sign in':'Sign in to ERP'}</h2>
        <p className="auth-subtitle">{isAdminRoute?'Sign in to the separate administration portal.':'Enter your details and choose your workspace to continue.'}</p>
        <form onSubmit={handleDemoLogin}>
          <label className="auth-label" htmlFor="login-email">Email address</label>
          <div className="auth-input-wrap"><Mail size={17}/><input id="login-email" type="email" autoComplete="username" placeholder="name@thesiacollege.com" value={loginEmail} onChange={e=>setLoginEmail(e.target.value)} required/></div>
          <label className="auth-label" htmlFor="login-password">Password</label>
          <div className="auth-input-wrap"><LockKeyhole size={17}/><input id="login-password" type={showPassword?'text':'password'} autoComplete="current-password" placeholder="Enter your password" value={loginPassword} onChange={e=>setLoginPassword(e.target.value)} required/><button type="button" className="password-toggle" onClick={()=>setShowPassword(v=>!v)} aria-label={showPassword?'Hide password':'Show password'}>{showPassword?<EyeOff size={17}/>:<Eye size={17}/>}</button></div>
          <div className="auth-options"><label className="remember-option"><input type="checkbox" checked={rememberDevice} onChange={e=>setRememberDevice(e.target.checked)}/> Remember this device</label><button type="button" onClick={()=>setLoginMessage('Password recovery will be enabled after secure backend authentication is connected.')}>Forgot password?</button></div>
          {isAdminRoute?<div className="admin-portal-label"><ShieldCheck size={17}/><span>Administrator workspace</span></div>:<>
          <label className="auth-label" htmlFor="login-role">Choose your workspace</label>
          <div className="auth-input-wrap auth-select-wrap"><ShieldCheck size={17}/><select id="login-role" value={role} onChange={e=>setRole(e.target.value as Role)}>{Object.keys(workspaces).filter(x=>x!=='Administrator').map(x=><option key={x}>{x}</option>)}</select><ChevronDown size={16}/></div>
          </>}
          {loginMessage&&<div className="auth-message" role="status">{loginMessage}</div>}
          <button className="auth-submit" type="submit">Continue to workspace <ArrowRight size={17}/></button>
        </form>
        <div className="auth-demo-note"><ShieldCheck size={15}/><span><b>Demo sign-in</b> — this preview accepts any non-empty email and password. Real account verification will be connected with the backend later.</span></div>
      </div>
      <div className="auth-panel-footer">© 2026 The S.I.A. College of Higher Education <span>{isAdminRoute?'Restricted administrator portal':'Privacy · Help & support'}</span></div>
    </section>
  </div>;
  return <div className={'app '+(dark?'dark':'light')}>
    <aside className={'sidebar '+(mobile?'show':'')}>
      <div className="brand"><div className="brand-mark">S</div><div><b>SIA FACULTY ERP</b><small>COLLEGE MANAGEMENT SUITE</small></div><button className="icon-btn mobile-close" onClick={()=>setMobile(false)} aria-label="Close menu"><X size={17}/></button></div>
      <div className="workspace-identity"><ShieldCheck size={16}/><span><small>SIGNED IN AS</small><b>{role}</b></span></div>
      <div className="eyebrow side-label">YOUR MENU</div>
      <nav>{nav.map((item,i)=>{const Icon=allIcons[i%allIcons.length];return <button key={item} className={'nav-item '+(page===item?'active':'')} onClick={()=>go(item)}><Icon size={17}/><span>{item}</span>{item==='Approvals'&&<em>{role==='Administrator'?'12':'05'}</em>}</button>})}</nav>
      <div className="sidebar-bottom"><div className="help-card"><LifeBuoy size={18}/><b>Need assistance?</b><small>Visit the ERP help centre</small><button onClick={()=>go('Help & Support')}>Open help centre</button></div><div className="profile"><div className="avatar">ER</div><div><b>ERP Demo User</b><small>{role}</small></div><button className="signout-btn" onClick={()=>{setAuthenticated(false);localStorage.removeItem('sia-demo-session');sessionStorage.removeItem('sia-demo-session');setLoginPassword('');setLoginEmail('');setPage('Overview');setQuery('')}} title="Sign out" aria-label="Sign out"><ArrowRight size={17}/></button></div></div>
    </aside>
    <section className="main-area">
      <header className="topbar"><div className="top-left"><button className="icon-btn mobile-menu" onClick={()=>setMobile(true)} aria-label="Open menu"><Menu size={18}/></button><div><small>THE S.I.A. COLLEGE OF HIGHER EDUCATION</small><b>{page}</b></div></div><div className="top-actions"><label className="search"><Search size={16}/><input value={query} onChange={e=>setQuery(e.target.value)} placeholder="Search dashboard records..." aria-label="Search dashboard records"/></label><button className="icon-btn notification" title="Notifications"><Bell size={18}/></button><button className="icon-btn" onClick={toggleTheme} title="Toggle theme" aria-label="Toggle theme">{dark?<Sun size={18}/>:<Moon size={18}/>}</button><div className="top-user"><div className="avatar">ER</div><span><b>ERP Demo User</b><small>{role}</small></span></div></div></header>
      <main>
        {accessMessage&&<div className="notice" role="status"><span className="notice-dot"/><div><b>Page not available in this workspace</b><small>{accessMessage}</small></div></div>}
        {(!nav.includes(page)&&page!=='Help & Support')?<section className="module-page"><div className="notice" role="alert"><span className="notice-dot"/><div><b>Access restricted</b><small>This page is not included in the {role} workspace. Return to the dashboard or contact the Administrator if access is required.</small></div></div><button className="primary" onClick={()=>go('Overview')}>Back to dashboard</button></section>:page==='Help & Support'?<HelpSupportModule role={role} onNavigate={go}/>:isSystemSettingsPage?<SystemSettingsModule/>:page==='Department Performance'?<DepartmentPerformanceModule role={role}/>:page==='Institutional Overview'?<InstitutionalOverviewModule role={role}/>:isTeachingRegisterPage?<TeachingRegisterModule role={role}/>:isAssistantPage?<ERPassistantModule role={role}/>:isReportsPage?<ReportsModule role={role}/>:isManagementPage?<ManagementModule page={page} role={role}/>:isWorkloadTimetablePage?<WorkloadTimetableModule page={page} role={role}/>:isLeaveAttendancePage?<LeaveAttendanceModule page={page} role={role}/>:isDevelopmentPage?<FacultyDevelopmentModule page={page} role={role}/>:<>
        <div className="page-heading"><div><div className="eyebrow">{config.eyebrow}</div><h1>{page==='Overview'?config.welcome:page}</h1><p>{page==='Overview'?config.description:`${page} · ${role} workspace preview. Module functionality will be delivered in the next development batches.`}</p></div><div className="heading-actions"><button className="secondary" onClick={()=>go(role==='Faculty'?'My Reports':'Reports')}><FileText size={15}/> View reports</button><button className="primary" onClick={()=>go(config.actions[0].target)}><ClipboardList size={15}/> Quick action</button></div></div>
        <div className="notice"><span className="notice-dot"/><div><b>Frontend demonstration workspace</b><small>All figures and records are illustrative sample data. No backend connection or real institutional records are active.</small></div></div>
        <div className="section-title"><div><h2>{role==='Faculty'?'Your weekly snapshot':role==='Principal'?'Institutional snapshot':role==='HOD'?'Department snapshot':'Institution snapshot'}</h2><p>Role-specific indicators for the current academic term</p></div><span className="period">Current semester <ChevronDown size={13}/></span></div>
        <div className="kpi-grid">{config.metrics.map((metric,i)=>{const Icon=metric.icon;return <article className="kpi" key={metric.label}><div className="kpi-top"><span>{metric.label}</span><div className="kpi-icon"><Icon size={18}/></div></div><strong>{metric.value}</strong><small>{metric.note}</small><div className="kpi-line"><span style={{width:[78,100,67,42][i]+'%'}}/></div></article>})}</div>
        <div className="quick-actions">{config.actions.map(action=>{const Icon=action.icon;return <button className="quick-action" key={action.label} onClick={()=>go(action.target)}><span><Icon size={17}/></span><b>{action.label}</b><span className="quick-arrow">→</span></button>})}</div>
        <div className="content-grid">
          <article className="surface"><div className="panel-heading"><div><h3>{config.leftTitle}</h3><p>{config.leftSubtitle}</p></div><ChartNoAxesCombined size={18}/></div>{config.bars.map(item=><div className="dept-row" key={item.label}><div><b>{item.label}</b><small>{item.meta}</small></div><strong>{item.value}%</strong><div className="progress"><span style={{width:item.value+'%'}}/></div></div>)}</article>
          <article className="surface"><div className="panel-heading"><div><h3>{config.rightTitle}</h3><p>{config.rightSubtitle}</p></div><Activity size={18}/></div>{config.activity.map((item,i)=>{const Icon=item.icon;return <div className="activity-row" key={item.title}><div className={'activity-icon tone-'+(i%4)}><Icon size={16}/></div><div><b>{item.title}</b><small>{item.meta}</small></div><span>{item.tag}</span></div>})}</article>
        </div>
        <article className="surface table-panel"><div className="panel-heading"><div><h3>{config.tableTitle}</h3><p>{config.tableSubtitle}</p></div><button className="secondary small" onClick={()=>go(nav[1]||'Overview')}>Open module</button></div><div className="table-wrap"><table><thead><tr><th>{config.columns[0].toUpperCase()}</th>{config.columns.slice(1).map(c=><th key={c}>{c.toUpperCase()}</th>)}<th>STATUS</th></tr></thead><tbody>{filteredRows.map(row=><tr key={row.primary}><td><b>{row.primary}</b><small className="cell-subtitle">{row.secondary}</small></td>{row.values.map((value,i)=><td key={i}>{value}</td>)}<td><span className={'status '+row.tone}>{row.status}</span></td></tr>)}{filteredRows.length===0&&<tr><td colSpan={config.columns.length+1} className="empty-state">No matching records found.</td></tr>}</tbody></table></div></article>
        <footer>© 2026 The S.I.A. College of Higher Education <span>SIA Faculty ERP 2.0 · Frontend preview</span></footer>
        </>}
      </main>
    </section>
  </div>;
}
