/**
 * 자유게시판 스크립트 - 디버깅 및 안정성 강화 버전
 */
const boardForm = document.getElementById('board-form');
const postList = document.getElementById('post-list');
const formWrapper = document.getElementById('form-wrapper');
const toggleFormBtn = document.getElementById('toggle-form');
const editIdInput = document.getElementById('edit-id');

document.addEventListener('DOMContentLoaded', () => {
    console.log('Board initialized.');
    renderPosts();
    
    if (toggleFormBtn) {
        toggleFormBtn.onclick = () => {
            resetForm();
            formWrapper.classList.add('visible');
            toggleFormBtn.style.display = 'none';
        };
    }
    
    const cancelBtn = document.getElementById('cancel-btn');
    if (cancelBtn) {
        cancelBtn.onclick = () => {
            formWrapper.classList.remove('visible');
            toggleFormBtn.style.display = 'block';
        };
    }
});

if (boardForm) {
    boardForm.onsubmit = (e) => {
        e.preventDefault();
        const name = document.getElementById('board-name').value;
        const email = document.getElementById('board-email').value;
        const message = document.getElementById('board-message').value;
        const editId = editIdInput.value;
        
        let posts = JSON.parse(localStorage.getItem('posts')) || [];

        if (editId) {
            const index = posts.findIndex(p => String(p.id) === String(editId));
            if (index > -1) {
                posts[index].name = name;
                posts[index].email = email;
                posts[index].message = message;
            }
        } else {
            posts.unshift({
                id: Date.now().toString(),
                name,
                email,
                message,
                date: new Date().toLocaleString('ko-KR'),
                reply: null
            });
        }
        
        localStorage.setItem('posts', JSON.stringify(posts));
        resetForm();
        formWrapper.classList.remove('visible');
        if (toggleFormBtn) toggleFormBtn.style.display = 'block';
        renderPosts();
    };
}

function resetForm() {
    boardForm.reset();
    editIdInput.value = '';
    document.getElementById('form-title').textContent = '게시글 작성';
    document.getElementById('submit-btn').textContent = '게시글 등록하기';
}

// 삭제 함수 - 더 이상의 실패는 없도록 로직 보강
window.deletePost = function(id) {
    if (!id) return;
    
    // 1. 확인 절차
    if (!window.confirm('게시글을 삭제하시겠습니까?')) return;

    // 2. 데이터 처리
    try {
        let posts = JSON.parse(localStorage.getItem('posts')) || [];
        const initialCount = posts.length;
        
        // 타입에 관계없이 비교하기 위해 == 사용 및 String 변환 병행
        const updatedPosts = posts.filter(p => String(p.id) != String(id));
        
        if (updatedPosts.length < initialCount) {
            localStorage.setItem('posts', JSON.stringify(updatedPosts));
            renderPosts();
            // 성공 피드백 (잠시 후 실행하여 렌더링 방해 방지)
            setTimeout(() => { alert('삭제 처리가 완료되었습니다.'); }, 50);
        } else {
            alert('삭제 대상을 찾을 수 없습니다. (ID 미일치)');
        }
    } catch (err) {
        alert('삭제 중 오류가 발생했습니다: ' + err.message);
    }
};

window.editPost = function(id) {
    let posts = JSON.parse(localStorage.getItem('posts')) || [];
    const post = posts.find(p => String(p.id) == String(id));
    if (post) {
        document.getElementById('board-name').value = post.name;
        document.getElementById('board-email').value = post.email;
        document.getElementById('board-message').value = post.message;
        editIdInput.value = post.id;
        
        document.getElementById('form-title').textContent = '게시글 수정';
        document.getElementById('submit-btn').textContent = '수정 완료';
        
        formWrapper.classList.add('visible');
        if (toggleFormBtn) toggleFormBtn.style.display = 'none';
        window.scrollTo({ top: 0, behavior: 'smooth' });
    }
};

function renderPosts() {
    if (!postList) return;
    const posts = JSON.parse(localStorage.getItem('posts')) || [];
    
    if (posts.length === 0) {
        postList.innerHTML = '<div class="post-empty">등록된 게시글이 없습니다.</div>';
        return;
    }

    postList.innerHTML = posts.map(post => `
        <div class="post-card">
            <div class="post-actions">
                <button class="action-btn" onclick="editPost('${post.id}')">수정</button>
                <button class="action-btn delete-btn" onclick="deletePost('${post.id}')">삭제</button>
            </div>
            <div class="post-meta">
                <span class="post-author">${escapeHtml(post.name)} (${maskEmail(post.email)})</span>
                <span class="post-date">${post.date}</span>
            </div>
            <div class="post-content">${escapeHtml(post.message)}</div>
            ${post.reply ? `<div class="reply-box"><span class="admin-reply">답변</span> ${escapeHtml(post.reply)}</div>` : ''}
        </div>
    `).join('');
}

function escapeHtml(str) {
    const div = document.createElement('div');
    div.textContent = str;
    return div.innerHTML;
}

function maskEmail(email) {
    const parts = email.split('@');
    if (parts.length < 2) return email;
    return parts[0].substring(0, 3) + '***@' + parts[1];
}

window.addReply = function(id, text) {
    let posts = JSON.parse(localStorage.getItem('posts')) || [];
    const idx = posts.findIndex(p => String(p.id) == String(id));
    if (idx > -1) {
        posts[idx].reply = text;
        localStorage.setItem('posts', JSON.stringify(posts));
        renderPosts();
    }
};
