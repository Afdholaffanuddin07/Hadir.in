const { GroupModel } = require('../../models');
const { ResponHandler } = require('../../utils');

const Group = new GroupModel();

class GroupController{

}
module.exports = { GroupController: new GroupController()}