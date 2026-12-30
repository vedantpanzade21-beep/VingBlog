
import conf from '../../conf/confi';
import { Client, TablesDB, Storage, Query, ID } from 'appwrite';

export class DServices {
    client = new Client();
    databases;
    storage;

    constructor() {
        this.client
            .setEndpoint(conf.VITEURL)
            .setProject(conf.VITEPROJECTID);

        this.databases = new TablesDB(this.client);
        this.storage = new Storage(this.client);
    }

    // CREATE POST
    async createPost({
        title,
        content,
        featuredImage,
        slug,
        status,
        userId,
        category,
        name
    }) {
        try {
            return await this.databases.createRow({
                databaseId: conf.VITEDATABASEID,
                tableId: conf.VITETABLEID,
                rowId: ID.unique(),
                data: {
                    title,
                    content,
                    featuredImage,
                    slug,
                    status,
                    userId,
                    category,
                    name
                   
                }
            });
        } catch (error) {
            console.error("createPost:", error);
            throw error;
        }
    }

    // UPDATE POST
    async updatePost({
        rowId,
        title,
        content,
        featuredImage,
        slug,
        status,
        category
    }) {
        try {
            return await this.databases.updateRow({
                databaseId: conf.VITEDATABASEID,
                tableId: conf.VITETABLEID,
                rowId,
                data: {
                    title,
                    content,
                    featuredImage,
                    slug,
                    status,
                    category
                }
            });
        } catch (error) {
            console.error("updatePost:", error);
            throw error;
        }
    }
// CREATE USER
async createUser({ userId, name , title }) {
    try {
        return await this.databases.createRow({
            databaseId: conf.VITEDATABASEID,
            tableId: conf.VITEUSERTABLEID,
            rowId: ID.unique(),
            data: {
                userId,
                name,
                title
            }
        });
    } catch (error) {
        console.error("createUser:", error);
        throw error;
    }
}
async getUser({ userId }) {
    try {
           if (!userId) {
            throw new Error("userId is required");
        }
        const result = await this.databases.listRows({
            databaseId: conf.VITEDATABASEID,
            tableId: conf.VITEUSERTABLEID,
            queries: [Query.equal("userId", [userId])]
        });

        return result?.rows[0] || null;

    } catch (error) {
        console.error("getUser:", error);
        throw error;
    }
}
    // DELETE POST
    async deletePost({ rowId }) {
        try {
            await this.databases.deleteRow({
                databaseId: conf.VITEDATABASEID,
                tableId: conf.VITETABLEID,
                rowId
            });

            return true;
        } catch (error) {
            console.error("deletePost:", error);
            throw error;
        }
    }

    // GET SINGLE POST
    async getPost({ rowId }) {
        try {
            return await this.databases.getRow({
                databaseId: conf.VITEDATABASEID,
                tableId: conf.VITETABLEID,
                rowId
            });
        } catch (error) {
            console.error("getPost:", error);
            throw error;
        }
    }

    // GET ALL POSTS
    async getPosts({
        querys = Query.equal("status", "active"),
        limit = 10,
        page = 1
    } = {}) {
        try {
            return await this.databases.listRows({
                databaseId: conf.VITEDATABASEID,
                tableId: conf.VITETABLEID,
                queries : [
                    querys,
                    Query.limit(limit),
                    Query.offset((page - 1) * limit)
                ]
            });
        } catch (error) {
            console.error("getPosts:", error);
            throw error;
        }
    }
    // avatar file 
    async uploadAvatar({file}) {
    try {
        const uploadedFile = await this.storage.createFile({
          bucketId : conf.VITEBUCKETID,
          fileId : ID.unique(),
          file
        });
        return uploadedFile
    } catch (error) {
        console.error("uploadAvatar:", error);
            throw error;
    }
    }
    getAvatar({ fileId }) {
        if (!fileId) return null;

        return this.storage.getFileView({
            bucketId: conf.VITEBUCKETID,
            fileId,
            
        });
    }
    async getUserAvatar({userId}){
        if(!userId) return;
        return await this.storage.getfile
    }
    // UPDATE USER PROFILE
async updateUser({ rowId, name, avatarFile, oldFileId }) {
    let uploadedFile = null;

    try {
        // Upload new avatar if selected
        if (avatarFile) {
            uploadedFile = await this.uploadAvatar({
                file: avatarFile
            });
        }

        // Update user row
        const data = { name };

        if (uploadedFile) {
            data.avatarUrl = uploadedFile.$id;
        }

        const updatedUser = await this.databases.updateRow({
            databaseId: conf.VITEDATABASEID,
            tableId: conf.VITEUSERTABLEID,
            rowId,
            data
        });

        // Delete old avatar after successful update
        if (uploadedFile && oldFileId) {
            await this.deleteFile({ fileId: oldFileId });
        }

        return updatedUser;

    } catch (error) {
        // Clean up newly uploaded file if database update fails
        if (uploadedFile) {
            try {
                await this.deleteFile({ fileId: uploadedFile.$id });
            } catch (deleteError) {
                console.error("Avatar cleanup:", deleteError);
            }
        }

        console.error("updateUser:", error);
        throw error;
    }
}
async updateAvatar({ rowId, file, oldFileId }) {
    try {
        const uploadedFile = await this.uploadAvatar({ file });
        const updatedUser = await this.databases.updateRow({
            databaseId: conf.VITEDATABASEID,
            tableId: conf.VITEUSERTABLEID,
            rowId,
            data: {
                avatarUrlId: uploadedFile.$id
            }
        });
        if (oldFileId && oldFileId !== uploadedFile.$id) {
            await this.deleteFile({ fileId: oldFileId });
        }
        return updatedUser;
    } catch (error) {
        console.error("updateAvatar:", error);
        throw error;
    }
}
async removeAvatar({ rowId, fileId }) {
    try {
        if (fileId) {
            await this.deleteFile({ fileId });
        }

        return await this.databases.updateRow({
            databaseId: conf.VITEDATABASEID,
            tableId: conf.VITEUSERTABLEID,
            rowId,
            data: {
                avatarUrlId: ""
            }
        });

    } catch (error) {
        console.error("removeAvatar:", error);
        throw error;
    }
}
    // CREATE FILE
    async createFile({ file }) {
        try {
            return await this.storage.createFile({
                bucketId: conf.VITEBUCKETID,
                fileId: ID.unique(),
                file
            });
        } catch (error) {
            console.error("createFile:", error);
            throw error;
        }
    }

    // DELETE FILE
    async deleteFile({ fileId }) {
        try {
            await this.storage.deleteFile({
                bucketId: conf.VITEBUCKETID,
                fileId
            });

            return true;
        } catch (error) {
            console.error("deleteFile:", error);
            throw error;
        }
    }

    // GET FILE PREVIEW
    getPreviewFile({ fileId }) {
        return this.storage.getFileView({
            bucketId: conf.VITEBUCKETID,
            fileId
        });
    }

    // LIKES 
   async createLike(userId, postId) {
    try {
      return await this.databases.createRow({
        databaseId: conf.VITEDATABASEID,
        tableId: conf.VITELIKESTABLEID,
        rowId:ID.unique(),
        data: {
            userId:userId,
            postId:postId
        }
      })
    } catch (error) {
        console.log("Appwrite service :: createLike :: error", error);
        throw error;
    }
}
   async removeLike(likeId) {
    try {
      return await this.databases.deleteRow({
        databaseId:conf.VITEDATABASEID,
        tableId:conf.VITELIKESTABLEID,
        rowId:likeId
       })

    } catch (error) {
        console.log("Appwrite service :: removeLike :: error", error);
        throw error;
    }
}
   async getLikes(postId) {
    try {
       return await this.databases.listRows({
        databaseId:conf.VITEDATABASEID,
        tableId:conf.VITELIKESTABLEID,
        queries:[Query.equal('postId' , postId)]
       })

    } catch (error) {
        console.log("Appwrite service :: getLikes :: error", error);
        throw error;
    }
}
   async getUserLike(userId, postId) {
    try {
     return await  this.databases.listRows({
             databaseId:conf.VITEDATABASEID,
        tableId:conf.VITELIKESTABLEID,
        queries: [
            Query.equal('userId', userId),
            Query.equal('postId', postId)
        ]
        })

    } catch (error) {
        console.log("Appwrite service :: getUserLike :: error", error);
        throw error;
    }
}
    // Comments 

    async createComment(userId , postId , comment) {
        try {
            return await this.databases.createRow({
                databaseId:conf.VITEDATABASEID,
                tableId:conf.VITECOMMENTSTABLEID,
                rowId:ID.unique(),
                data: {
                    userId,
                    postId,
                    comment
                }
            })
        } catch (error) {
             console.log("Appwrite service :: createComment :: error", error);
        throw error;
        }
    }
    async deleteComment(commentId){
        try {
            return await this.databases.deleteRow({
                databaseId:conf.VITEDATABASEID,
                tableId:conf.VITECOMMENTSTABLEID,
                rowId:commentId
            })
        } catch (error) {
              console.log("Appwrite service :: deleteComment :: error", error);
        throw error;
        }
    }
    async getUserComment(userId){
        try {
            return await this.databases.listRows({
                databaseId:conf.VITEDATABASEID,
                tableId:conf.VITECOMMENTSTABLEID,
                queries : [Query.equal("userId" , userId)]
            })
        } catch (error) {
            console.log("Appwrite service :: getUSerComment :: error", error);
            throw error
        }
    }
    async getComments(postId){
        try {
            return await this.databases.listRows({
                 databaseId:conf.VITEDATABASEID,
                tableId:conf.VITECOMMENTSTABLEID,
                queries : [Query.equal("postId" , postId)]
            })
        } catch (error) {
             console.log("Appwrite service :: getComments :: error", error);
            throw error
        }
    }
    async  updateComment(commentId , comment) {
        try {
            return await this.databases.updateRow({
                databaseId: conf.VITEDATABASEID,
                tableId:conf.VITECOMMENTSTABLEID,
                rowId:commentId,
                data: {
                    comment
                }
            })
        } catch (error) {
             console.log("Appwrite service :: updateComment :: error", error);
            throw error
        }
}
    // bookmark
    async createBookMark({data}){
        try {
            return await this.databases.createRow({
                databaseId:conf.VITEDATABASEID,
                tableId:conf.VITEBOOKMARKTABLEID,
                rowId:ID.unique(),
                data: data
            })
        } catch (error) {
               console.log("Appwrite service :: createBookMark :: error", error);
            throw error
        }
    }
    async deleteBookMark(bookMarkId){
        try {
            return await this.databases.deleteRow({
                databaseId:conf.VITEDATABASEID,
                tableId:conf.VITEBOOKMARKTABLEID,
                rowId:bookMarkId
            })
        } catch (error) {
            console.log("Appwrite service :: deleteBookMark :: error", error);
            throw error
        }
    }
    async getUserBookMarks(userId){
        try {
            return await this.databases.listRows({
                databaseId:conf.VITEDATABASEID,
                tableId:conf.VITEBOOKMARKTABLEID,
                queries : [
                    Query.equal("userId" , userId)
                ]
            })
        } catch (error) {
              console.log("Appwrite service :: getBookMarks :: error", error);
            throw error
        }
    }
    // views
    async createView(userId , postId){
        try {
            const existingView = await this.databases.listRows({
                databaseId:conf.VITEDATABASEID,
                tableId:conf.VITEVIEWSTALBEID,
                queries:[
                    Query.equal("postId" , postId),
                    Query.equal("userId" , userId)
                ]   
            })
            if(existingView.rows.length > 0){
                return existingView.rows[0];
            }

            return await this.databases.createRow({
                databaseId:conf.VITEDATABASEID,
                tableId:conf.VITEVIEWSTALBEID,
                rowId : ID.unique(),
                data : {
                    userId,
                    postId
                }
            })
        } catch (error) {
             console.log("Appwrite service :: createView :: error", error);
            throw error
        }
    }

    async getPostViews(postId){
        try {
            return await this.databases.listRows({
                  databaseId:conf.VITEDATABASEID,
                tableId:conf.VITEVIEWSTALBEID,
                queries : [Query.equal("postId" , postId)]
            })
        } catch (error) {
            console.log("Appwrite service :: getViews :: error", error);
            throw error
        }
    }
    // hype
    async createHype(userId , postId){
        try {
            return await this.databases.createRow({
                databaseId: conf.VITEDATABASEID,
                tableId: conf.VITEHYPETABLEID,
                rowId : ID.unique(),
                data: {
                    userId,
                    postId
                }
            })
        } catch (error) {
              console.log("Appwrite service :: createHype :: error", error);
            throw error
        }
    }
    async getUserHypes(userId){
        try {
            return await this.databases.listRows({
                databaseId: conf.VITEDATABASEID,
                tableId: conf.VITEHYPETABLEID,
                queries: [
                    Query.equal("userId" , userId)
                ]
            })
        } catch (error) {
             console.log("Appwrite service :: getUserHypes :: error", error);
            throw error
        }
    }
    async getHypes(postId){
        try {
            return await this.databases.listRows({
                    databaseId: conf.VITEDATABASEID,
                tableId: conf.VITEHYPETABLEID,
                queries: [
                    Query.equal("postId" , postId)
                ]
            })
        } catch (error) {
              console.log("Appwrite service :: getHypes :: error", error);
            throw error
        }
    }

  
async createFeedBacks({
    userId,
    type,
    description = "",
    rating = null
}) {
    try {
        if (!userId) throw new Error("User ID is required");

        const allowedTypes = ["General", "Bug", "Feature"];

        if (!allowedTypes.includes(type)) {
            throw new Error("Invalid Feedback Type");
        }

        if (
            rating !== null &&
            (!Number.isInteger(rating) || rating < 1 || rating > 5)
        ) {
            throw new Error("Rating must be between 1 and 5");
        }

        return await this.databases.createRow({
            databaseId: conf.VITEDATABASEID,
            tableId: conf.VITEFEEDBACKSTABLEID,
            rowId: ID.unique(),

            data: {
                userId,
                type,
                description: description.trim(),
                rating,
                Status: "Pending"
            }
        });

    } catch (error) {
        console.log("Appwrite service :: createFeedBacks :: error", error);
        throw error;
    }
}

async getFeedBacks() {
    try {
        return await this.databases.listRows({
            databaseId: conf.VITEDATABASEID,
            tableId: conf.VITEFEEDBACKSTABLEID
        });

    } catch (error) {
        console.log("Appwrite service :: getFeedBacks :: error", error);
        throw error;
    }
}

async updateFeedBackStatus({ rowId, Status }) {
    try {
        const allowedStatus = [
            "Resolved",
            "Reviewing",
            "Pending"
        ];

        if (!rowId) throw new Error("Feedback row ID is required");

        if (!allowedStatus.includes(Status)) {
            throw new Error("Invalid Feedback Status");
        }

        return await this.databases.updateRow({
            databaseId: conf.VITEDATABASEID,
            tableId: conf.VITEFEEDBACKSTABLEID,
            rowId,

            data: {
                Status
            }
        });

    } catch (error) {
        console.log("Appwrite service :: updateFeedBackStatus :: error", error);
        throw error;
    }
}

async getFeedBackByType({ type }) {
    try {
        const allType = ["General", "Bug", "Feature"];

        if (!allType.includes(type)) {
            throw new Error("Invalid Feedback Type");
        }

        return await this.databases.listRows({
            databaseId: conf.VITEDATABASEID,
            tableId: conf.VITEFEEDBACKSTABLEID,

            queries: [
                Query.equal("type", type)
            ]
        });

    } catch (error) {
        console.log("Appwrite service :: getFeedBackByType :: error", error);
        throw error;
    }
}

}
const service = new DServices();

export default service;
