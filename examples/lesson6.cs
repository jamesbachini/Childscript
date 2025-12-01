newobject mydb
newobject mydb.user1
set mydb.user1.name John
set mydb.user1.email john@gmail.com
newobject mydb.user2
set mydb.user2.name Claire
set mydb.user2.email claire@hotmail.com

title My Friends
foreach mydb as user
  type $user.name can be contacted at $user.email
end foreach