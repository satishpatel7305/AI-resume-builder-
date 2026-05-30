// LocalStorage based API - No backend required!

const generateId = () => Math.random().toString(36).substr(2, 9) + Date.now().toString(36);

const getResumes = () => {
  const data = localStorage.getItem('resumes');
  return data ? JSON.parse(data) : [];
};

const saveResumes = (resumes) => {
  localStorage.setItem('resumes', JSON.stringify(resumes));
};

const CreateNewResume = (payload) => {
  return new Promise((resolve) => {
    const resumes = getResumes();
    const newResume = {
      ...payload.data,
      documentId: generateId(),
      createdAt: new Date().toISOString(),
      themeColor: '#f97316',
    };
    resumes.push(newResume);
    saveResumes(resumes);
    resolve({ data: { data: newResume } });
  });
};

const GetUserResumes = (userEmail) => {
  return new Promise((resolve) => {
    const resumes = getResumes();
    const filtered = resumes.filter(r => r.userEmail === userEmail);
    resolve({ data: { data: filtered } });
  });
};

const UpdateResumeDetail = (documentId, payload) => {
  return new Promise((resolve) => {
    const resumes = getResumes();
    const index = resumes.findIndex(r => r.documentId === documentId);
    if (index !== -1) {
      resumes[index] = { ...resumes[index], ...payload.data };
      saveResumes(resumes);
      resolve({ data: { data: resumes[index] } });
    } else {
      resolve({ data: { data: null } });
    }
  });
};

const GetResumeById = (documentId) => {
  return new Promise((resolve) => {
    const resumes = getResumes();
    const resume = resumes.find(r => r.documentId === documentId);
    resolve({ data: { data: resume || {} } });
  });
};

const DeleteResumeById = (documentId) => {
  return new Promise((resolve) => {
    const resumes = getResumes();
    const filtered = resumes.filter(r => r.documentId !== documentId);
    saveResumes(filtered);
    resolve({ data: { success: true } });
  });
};

export default {
  CreateNewResume,
  GetUserResumes,
  UpdateResumeDetail,
  GetResumeById,
  DeleteResumeById
};
