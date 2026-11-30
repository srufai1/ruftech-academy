export const admin={id:"owner-a",role:"admin"};
export const other={id:"owner-b",role:"admin"};
export const create=(rowNumber,firstName,lastName,classId=1)=>({
  rowNumber,firstName,lastName,classId,dateOfBirth:"2015-04-03",status:"active",kind:"create"
});
export const pupil={id:3,permanentId:"STU-000001",fullName:"Ama Kyei",dateOfBirth:"2015-04-03",
  parentPhone:"+1 202 555 0105",gender:"female"};
export function practiceStore(rows,{failedRow=null,existing=[]}={}){
  let state={preview:{ownerId:admin.id,consumed:false,rows},students:existing,memberships:[],audit:[]};
  const store={
    async transaction(callback){
      const copy=structuredClone(state);
      const tx={
        async lockPreview(token){return token==="preview-a"?copy.preview:null;},
        async insertStudent(row){
          if(row.rowNumber===failedRow)throw new Error("Practice write failed");
          const id=copy.students.length+100;
          copy.students.push({id,...row});
          return id;
        },
        async insertMembership(studentId,classId){copy.memberships.push({studentId,classId});},
        async findStudent(id){return copy.students.find(p=>p.permanentId===id)??null;},
        async updateParentPhone(id,phone){copy.students.find(p=>p.id===id).parentPhone=phone;},
        async addPhoneEvent(event){copy.audit.push(event);},
        async consumePreview(){copy.preview.consumed=true;}
      };
      const result=await callback(tx);
      state=copy;
      return result;
    }
  };
  return {store,snapshot:()=>structuredClone(state),setBirthDate:value=>{state.students[0].dateOfBirth=value;}};
}
