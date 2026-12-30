

const conf = {
    VITEURL: String(import.meta.env.VITE_APPWRITE_URL),
    VITEOWNERID : String(import.meta.env.VITE_APPWRITE_OWNER_ID),
    VITEPROJECTID: String(import.meta.env.VITE_APPWRITE_PROJECT_ID),
    VITEDATABASEID: String(import.meta.env.VITE_APPWRITE_DATABASE_ID),
    VITETABLEID: String(import.meta.env.VITE_APPWRITE_TABLE_ID),
    VITEBUCKETID: String(import.meta.env.VITE_APPWRITE_BUCKET_ID),
    VITEUSERTABLEID : String(import.meta.env.VITE_APPWRITE_USER_TABLE_ID),
    VITELIKESTABLEID : String(import.meta.env.VITE_APPWRITE_LIKES_TABLE_ID),
    VITECOMMENTSTABLEID : String(import.meta.env.VITE_APPWRITE_COMMENT_TABLE_ID),
    VITEBOOKMARKTABLEID : String(import.meta.env.VITE_APPWRITE_BOOKMARK_TABLE_ID ),
    VITEVIEWSTALBEID : String(import.meta.env.VITE_APPWRITE_VIEWS_TALBE_ID ),
    VITEHYPETABLEID : String(import.meta.env.VITE_APPWRITE_HYPE_TABLE_ID ),
    VITEFEEDBACKSTABLEID : String(import.meta.env.VITE_APPWRITE_FEEDBACKS_TABLE_ID)
}

export default conf