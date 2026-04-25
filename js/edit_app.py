import sys

file_path = r'c:\Users\Nischay B N\OneDrive\Documents\DayZer0 1.0\DayZer0 1.0\js\app.js'

with open(file_path, 'r', encoding='utf-8') as f:
    content = f.read()

# 1. Remove Mock Data
mock_start = content.find('studentsData: [')
mock_end = content.find('// Analytics Helpers')

if mock_start != -1 and mock_end != -1:
    content = content[:mock_start] + """studentsData: [],
    studentMetrics: { coursesCompleted: 0, timeTaken: '0 hrs', accuracy: '0%', learningSpeed: 'Normal' },
    tasks: [],

    """ + content[mock_end:]

# 2. assignCourse -> assignTask
content = content.replace('assignCourse: function(courseName)', 'assignTask: function(taskName)')
content = content.replace('assignCourse: function(courseName)', 'assignTask: function(taskName)')
content = content.replace('assignCourse', 'assignTask')
content = content.replace('"${courseName}"', '"${taskName}"')

# 3. navigate
content = content.replace("['home', 'courses', 'innovation', 'events']", "['home', 'tasks', 'innovation', 'events']")
content = content.replace("path === 'course'", "path === 'task'")
content = content.replace("this.views.course(param)", "this.views.task(param)")

# 4. renderMainScrollApp
content = content.replace('<section id="courses"', '<section id="tasks"')
content = content.replace('${this.views.allCourses()}', '${this.views.allTasks()}')

# 5. views.allCourses -> views.allTasks
content = content.replace('allCourses: function()', 'allTasks: function()')
content = content.replace('<h1>Courses Catalog</h1>', '<h1>Tasks Catalog</h1>')
content = content.replace("onclick=\"app.navigate('course'", "onclick=\"app.navigate('task'")
content = content.replace("onclick=\"app.navigate('course', 'all')\"", "onclick=\"app.navigate('tasks')\"")

# 6. studentHome views
content = content.replace('<h3>Courses</h3>', '<h3>Tasks</h3>')
content = content.replace('Available Tasks & Courses', 'Available Tasks')

# Add Back button to studentDetail
content = content.replace("this.studentsData.find(s => s.id === id);", "this.studentsData.find(s => s.id === id);")
# The studentDetail actually has a back button already according to plan.

# Update views.profile to include Remove Photo and Edit USN
profile_usn_html = """<p class="text-muted" style="margin: 0.25rem 0;">${this.currentUser.department} | USN: ${this.currentUser.usn} <button class="btn btn-outline" style="padding: 0.2rem 0.5rem; font-size: 0.7rem; margin-left: 0.5rem;" onclick="app.editUsn()">Edit</button></p>"""
content = content.replace('<p class="text-muted" style="margin: 0.25rem 0;">${this.currentUser.department} | USN: ${this.currentUser.usn}</p>', profile_usn_html)

profile_buttons_html = """<button class="btn btn-outline" style="margin-bottom: 1rem;" onclick="app.navigate('home')"><i class="ri-arrow-left-line"></i> Back</button>
                    <div style="display: flex; flex-direction: column; align-items: center; margin-bottom: 2rem;">"""
content = content.replace('<div style="display: flex; flex-direction: column; align-items: center; margin-bottom: 2rem;">', profile_buttons_html, 1)

remove_photo_html = """<button class="btn btn-outline" onclick="document.getElementById('avatar-upload-input').click()" style="margin-top: 1rem; padding: 0.25rem 0.75rem; font-size: 0.85rem;">Edit Photo</button>
                        <button class="btn btn-danger" onclick="app.removeAvatar()" style="margin-top: 0.5rem; padding: 0.25rem 0.75rem; font-size: 0.85rem; border: 1px solid var(--danger); background: transparent; color: var(--danger);">Remove Photo</button>"""
content = content.replace('<button class="btn btn-outline" onclick="document.getElementById(\'avatar-upload-input\').click()" style="margin-top: 1rem; padding: 0.25rem 0.75rem; font-size: 0.85rem;">Edit Photo</button>', remove_photo_html)

# Now we need to append the removeAvatar and editUsn logic to the app object.
# Let's add them right before submitPitch: async function(event)
new_functions = """
    removeAvatar: async function() {
        if (!confirm('Are you sure you want to remove your profile photo?')) return;
        
        const API_BASE = 'http://' + window.location.hostname + ':3000/api';
        try {
            const response = await fetch(`${API_BASE}/profile/avatar`, {
                method: 'DELETE',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ student_id: this.currentUser.id })
            });

            if (response.ok) {
                this.currentUser.avatar_url = null;
                localStorage.setItem('dayzer0_user', JSON.stringify(this.currentUser));
                
                const newAvatarUrl = this.getAvatarUrl();
                document.getElementById('profile-img').src = newAvatarUrl;
                const pageAvatar = document.getElementById('profile-page-avatar');
                if (pageAvatar) pageAvatar.src = newAvatarUrl;
                
                alert('Profile photo removed.');
            } else {
                const errData = await response.json();
                alert('Error: ' + errData.error);
            }
        } catch (err) {
            console.error(err);
            alert('Error connecting to backend: ' + err.message);
        }
    },

    editUsn: async function() {
        const newUsn = prompt('Enter your new USN (alphanumeric):');
        if (!newUsn || !/^[A-Za-z0-9]+$/.test(newUsn)) {
            if (newUsn) alert('Invalid USN format.');
            return;
        }

        const currentPassword = prompt('Enter your current password to confirm this change:');
        if (!currentPassword) return;

        const API_BASE = 'http://' + window.location.hostname + ':3000/api';
        try {
            const response = await fetch(`${API_BASE}/profile/usn`, {
                method: 'PUT',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ 
                    student_id: this.currentUser.id,
                    newUsn: newUsn,
                    currentPassword: currentPassword
                })
            });

            if (response.ok) {
                this.currentUser.usn = newUsn;
                localStorage.setItem('dayzer0_user', JSON.stringify(this.currentUser));
                alert('USN successfully updated!');
                this.navigate('profile'); // Refresh profile view
            } else {
                const errData = await response.json();
                alert('Error: ' + errData.error);
            }
        } catch (err) {
            console.error(err);
            alert('Error connecting to backend: ' + err.message);
        }
    },

    """

content = content.replace('submitPitch: async function(event) {', new_functions + 'submitPitch: async function(event) {')

# Write back
with open(file_path, 'w', encoding='utf-8') as f:
    f.write(content)

print("Done")
